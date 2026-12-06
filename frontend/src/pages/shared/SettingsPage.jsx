import React, { useEffect, useState } from 'react';
import {
  Palette,
  Bell,
  Accessibility,
  Sun,
  Moon,
  Monitor,
  CheckCircle2,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import { useNotifications } from '@/context/NotificationContext';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import { THEME_MODES } from '@/constants';
import { cn } from '@/utils/helpers';

export function SettingsPage({ initialTab = 'appearance' }) {
  const [tab, setTab] = useState(initialTab);
  const { preferences, setPreferences } = useNotifications();
  const { accessibilityPrefs, setAccessibilityPrefs } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Palette, desc: 'Theme & surface styling' },
    { id: 'notifications', label: 'Notifications', icon: Bell, desc: 'Alert channels' },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility, desc: 'Typography & motion' },
  ];

  const themeCards = [
    {
      id: THEME_MODES.LIGHT,
      title: 'Light Mode',
      desc: 'Crisp white cards on slate canvas',
      icon: Sun,
      previewBg: 'bg-[#F8FAFC]',
      previewCard: 'bg-white border-slate-200',
      previewBar: 'bg-violet-600',
    },
    {
      id: THEME_MODES.DARK,
      title: 'Dark Mode',
      desc: 'Deep navy surfaces with refined contrast',
      icon: Moon,
      previewBg: 'bg-[#0B1222]',
      previewCard: 'bg-[#111C33] border-[#24365A]',
      previewBar: 'bg-violet-500',
    },
    {
      id: THEME_MODES.SYSTEM,
      title: 'System Default',
      desc: 'Automatically follows OS color scheme',
      icon: Monitor,
      previewBg: 'bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC] to-[#0B1222]',
      previewCard: 'bg-white/90 dark:bg-[#111C33]/90 border-slate-300 dark:border-[#24365A]',
      previewBar: 'bg-blue-500',
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      <PageHeader
        title="Settings & Preferences"
        subtitle="Configure appearance, notification rules, and accessibility preferences"
        breadcrumbs={[{ label: 'Settings' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Settings Left Navigation */}
        <aside className="lg:col-span-3">
          <div className="saas-card p-2 flex lg:flex-col gap-1 overflow-x-auto">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
 'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all shrink-0',
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-200'
                  )}
                >
                  <Icon className={cn('h-4 w-4 shrink-0', active ? 'text-white' : 'text-slate-400')} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-tight">{t.label}</p>
                    <p className={cn('hidden lg:block text-[10px] mt-0.5', active ? 'text-violet-100' : 'text-slate-400')}>
                      {t.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Settings Main Content */}
        <div className="lg:col-span-9 space-y-6">
          {tab === 'appearance' && (
            <div className="saas-card p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Theme Preference</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Instantly adapts every portal, chart, table, and modal. Your choice is saved to this browser.
                  </p>
                </div>
                <ThemeSwitcher variant="segmented" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {themeCards.map((card) => {
                  const Icon = card.icon;
                  const active = theme === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        setTheme(card.id);
                        toast.info('Theme Updated', `${card.title} applied.`);
                      }}
                      className={cn(
 'rounded-2xl border p-3.5 text-left transition-all',
                        active
                          ? 'border-violet-500 ring-2 ring-violet-500/20 bg-violet-50/50 dark:bg-violet-500/10'
                          : 'border-slate-200 dark:border-[#24365A] hover:border-violet-300 dark:hover:border-violet-400/40'
                      )}
                    >
                      <div className={cn('h-20 rounded-xl border border-slate-200/70 dark:border-[#24365A] p-2.5 mb-3 flex flex-col justify-between', card.previewBg)}>
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-red-400" />
                          <span className="h-2 w-2 rounded-full bg-amber-400" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>
                        <div className={cn('h-8 rounded-lg border p-1.5 flex items-center gap-2', card.previewCard)}>
                          <span className={cn('h-2.5 w-8 rounded-full', card.previewBar)} />
                          <span className="h-2 w-10 rounded-full bg-slate-300/60 dark:bg-slate-600/60" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                          <Icon className="h-3.5 w-3.5 text-violet-500" />
                          {card.title}
                        </span>
                        {active && <CheckCircle2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{card.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="saas-card p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Notification Preferences</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Choose which notifications appear in your portal feed.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { key: 'accreditationAlerts', title: 'NCEAC Accreditation & Missing Evidence', desc: 'Alerts when SAR criteria or course folders need signatures.' },
                  { key: 'riskPredictions', title: 'Early-Warning Student Risk Alerts', desc: 'Predictive flags when CLO mastery trends below KPI targets.' },
                  { key: 'assessmentDeadlines', title: 'Assessment & Marks Entry Deadlines', desc: 'Reminders for upcoming quizzes, finals, and draft marks.' },
                  { key: 'aiTutorUpdates', title: 'AI Tutor & Remedial Study Updates', desc: 'Notifications when personalized practice paths are ready.' },
                ].map((item) => {
                  const checked = Boolean(preferences[item.key]);
                  return (
                    <label
                      key={item.key}
                      className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 dark:border-[#1E2E4E] p-4 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-[#0E172B]/60 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          setPreferences((prev) => ({ ...prev, [item.key]: e.target.checked }));
                          toast.info('Preference Saved', `${item.title} ${e.target.checked ? 'enabled' : 'paused'}.`);
                        }}
                        className="h-4 w-4 rounded text-violet-600 focus:ring-violet-500 shrink-0"
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'accessibility' && (
            <div className="saas-card p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Accessibility Options</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Customize typography scale and motion ergonomics.
                </p>
              </div>
              <label className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 dark:border-[#1E2E4E] p-4 cursor-pointer">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Larger Interface Text</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Increases root typography size across dashboards, tables, and charts.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(accessibilityPrefs.largeText)}
                  onChange={(e) => {
                    setAccessibilityPrefs((p) => ({ ...p, largeText: e.target.checked }));
                    toast.info('Accessibility Updated', e.target.checked ? 'Larger text enabled.' : 'Default text size restored.');
                  }}
                  className="h-4 w-4 rounded text-violet-600 focus:ring-violet-500"
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
