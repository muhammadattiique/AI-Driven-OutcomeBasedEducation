import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  ExternalLink,
  Search,
  ShieldCheck,
  BrainCircuit,
  ClipboardList,
  Sparkles,
  Calendar,
  FileSearch,
} from 'lucide-react';
import { useNotifications } from '@/context/NotificationContext';
import { useToast } from '@/context/ToastContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/States';
import { cn, formatDate } from '@/utils/helpers';

const ICON_BY_CATEGORY = {
  Accreditation: ShieldCheck,
  Assessments: ClipboardList,
 'Predictive AI': BrainCircuit,
 'AI Tutor': Sparkles,
  Deadlines: Calendar,
 'AI NLP': FileSearch,
};

export function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { toast } = useToast();
  const [filter, setFilter] = useState('All');
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const categories = useMemo(() => ['All', ...new Set(notifications.map((n) => n.category))],
    [notifications]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notifications.filter((n) => {
      if (filter !== 'All' && n.category !== filter) return false;
      if (unreadOnly && n.read) return false;
      if (q && !n.title.toLowerCase().includes(q) && !n.message.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [notifications, filter, unreadOnly, query]);

  const highPriorityCount = notifications.filter((n) => n.severity === 'danger' || n.severity === 'warning').length;

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader
        title="Notification Center"
        subtitle="Real-time academic alerts, accreditation reminders, and AI outcome insights"
        breadcrumbs={[{ label: 'Notifications' }]}
        actions={
          <button
            type="button"
            disabled={unreadCount === 0}
            onClick={() => {
              markAllAsRead();
              toast.success('All Read', 'Marked all notifications as read.');
            }}
            className="saas-btn-secondary"
          >
            <CheckCheck className="h-4 w-4" /> Mark All Read ({unreadCount})
          </button>
        }
      />

      {/* Quick Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="saas-card p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Total Alerts</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{notifications.length}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-[#1B2C4F] text-slate-600 dark:text-slate-300 flex items-center justify-center">
            <Bell className="h-5 w-5" />
          </div>
        </div>
        <div className="saas-card p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Unread</p>
            <p className="text-2xl font-bold text-violet-600 dark:text-violet-400 mt-0.5">{unreadCount}</p>
          </div>
          <StatusBadge label={unreadCount > 0 ? 'Attention Needed' : 'All Caught Up'} variant={unreadCount > 0 ? 'indigo' : 'success'} />
        </div>
        <div className="saas-card p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Priority / Risk</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-0.5">{highPriorityCount}</p>
          </div>
          <StatusBadge label="Actionable" variant="warning" />
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="saas-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? notifications.length
                : notifications.filter((n) => n.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
 'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                  filter === cat
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-100/80 dark:bg-[#0D162A] text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-200'
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
 'rounded-md px-1.5 py-0.5 text-[10px]',
                    filter === cat ? 'bg-white/20 text-white' : 'bg-white dark:bg-[#15223E] text-slate-500 dark:text-slate-400'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={unreadOnly}
              onChange={(e) => setUnreadOnly(e.target.checked)}
              className="rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
            Unread only
          </label>
          <div className="relative w-full sm:w-52">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search alerts..."
              aria-label="Search notifications"
              className="saas-input pl-8 py-1.5 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Notifications List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No matching notifications"
          description="Try clearing your search or switching off the Unread Only filter."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((n) => {
            const CatIcon = ICON_BY_CATEGORY[n.category] || Bell;
            return (
              <div
                key={n.id}
                className={cn(
 'saas-card-hover p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
                  !n.read && 'border-l-4 border-l-violet-500 bg-violet-50/40 dark:bg-violet-500/[0.05]'
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
 'h-10 w-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5',
                      n.severity === 'danger'
                        ? 'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400'
                        : n.severity === 'warning'
                        ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400'
                        : n.severity === 'success'
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                        : 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300'
                    )}
                  >
                    <CatIcon className="h-5 w-5" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge label={n.category} variant={n.severity} />
                      <span className="text-xs text-slate-400">{formatDate(n.timestamp)}</span>
                      {!n.read && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-600 dark:text-violet-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                          New
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{n.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{n.message}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 sm:pl-4">
                  {!n.read && (
                    <button
                      type="button"
                      onClick={() => markAsRead(n.id)}
                      className="saas-btn-secondary py-1.5 px-3 text-xs"
                    >
                      Mark Read
                    </button>
                  )}
                  {n.actionUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        markAsRead(n.id);
                        navigate(n.actionUrl);
                      }}
                      className="saas-btn-primary py-1.5 px-3.5 text-xs"
                    >
                      Open <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
