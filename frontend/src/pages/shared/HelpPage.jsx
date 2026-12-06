import React, { useState } from 'react';
import {
  Sparkles,
  Terminal,
  Keyboard,
  Copy,
  Check,
  Building2,
  Users,
  GraduationCap,
  Server,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/context/ToastContext';
import { API_CONFIG } from '@/services/api/httpClient';

const ENV_SNIPPET = `VITE_API_BASE_URL=http://localhost:8080/api
VITE_AI_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCK_DATA=false`;

export function HelpPage() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyEnv = () => {
    navigator.clipboard?.writeText(ENV_SNIPPET);
    setCopied(true);
    toast.info('Copied', '.env snippet copied to clipboard.');
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader
        title="Help & Backend Integration Guide"
        subtitle="Portal quick-start, keyboard shortcuts, and Spring Boot / FastAPI connection architecture"
        breadcrumbs={[{ label: 'Help' }]}
      />

      {/* Role Quick Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: Building2,
            role: 'Admin / HOD',
            tips: 'Use CLO/PLO Mapping Matrix to calibrate outcome weights, and NCEAC Accreditation to inspect missing SAR artifacts.',
            tone: 'from-violet-600 to-indigo-600 shadow-violet-500/25',
          },
          {
            icon: Users,
            role: 'Instructor',
            tips: 'Upload syllabi to NLP Syllabus Parser, assemble Assessment Blueprints, and record question-wise marks in Marks Entry.',
            tone: 'from-cyan-500 to-blue-600 shadow-cyan-500/25',
          },
          {
            icon: GraduationCap,
            role: 'Student',
            tips: 'Explore your Competency Radar, monitor early-warning risk predictions, and practice weak CLOs in AI Tutor.',
            tone: 'from-emerald-500 to-teal-600 shadow-emerald-500/25',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.role} className="saas-card-hover p-5 space-y-3">
              <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${card.tone} text-white flex items-center justify-center shadow-lg`}>
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{card.role} Guide</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{card.tips}</p>
            </div>
          );
        })}
      </div>

      {/* Keyboard Shortcuts */}
      <div className="saas-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white flex items-center justify-center shadow-sm"><Keyboard className="h-4 w-4" /></span>
          Keyboard Shortcuts
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            { keys: ['Ctrl', 'K'], label: 'Open Global Command Palette' },
            { keys: ['?', '?'], label: 'Navigate Search Results' },
            { keys: ['Esc'], label: 'Close Modals & Popovers' },
          ].map((sc) => (
            <div key={sc.label} className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-[#1E2E4E] p-3">
              <span className="text-slate-600 dark:text-slate-300">{sc.label}</span>
              <div className="flex items-center gap-1">
                {sc.keys.map((k) => (
                  <kbd
                    key={k}
                    className="rounded-md border border-slate-200 dark:border-[#24365A] bg-slate-50 dark:bg-[#0D162A] px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Backend Integration Guide */}
      <div className="saas-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-sm"><Terminal className="h-4 w-4" /></span>
            Connecting Spring Boot &amp; Python FastAPI
          </h3>
          <StatusBadge
            label={API_CONFIG.USE_MOCK_DATA ? 'Local Data Mode' : 'Live API Mode'}
            variant={API_CONFIG.USE_MOCK_DATA ? 'info' : 'success'}
          />
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          All UI screens communicate through centralized service wrappers in <code className="rounded bg-violet-50 dark:bg-violet-500/10 px-1.5 py-0.5 text-violet-700 dark:text-violet-300">src/services/</code>. Update your <code className="rounded bg-violet-50 dark:bg-violet-500/10 px-1.5 py-0.5 text-violet-700 dark:text-violet-300">.env</code> file to switch seamlessly to live microservices without modifying page components.
        </p>

        <div className="relative">
          <button
            type="button"
            onClick={copyEnv}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white transition-colors"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <pre className="rounded-xl bg-[#101B35] text-slate-100 p-4 text-xs overflow-x-auto leading-relaxed">
            {ENV_SNIPPET}
          </pre>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
          <div className="rounded-xl border border-violet-100 dark:border-violet-500/20 bg-violet-50/40 dark:bg-violet-500/5 p-4 space-y-1.5">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Server className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" /> Spring Boot Core API
            </p>
            <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">{API_CONFIG.CORE_BASE_URL}</p>
            <p className="text-slate-500 dark:text-slate-400">Auth, courses, marks, CLO/PLO mappings, and accreditation workflows</p>
          </div>
          <div className="rounded-xl border border-cyan-100 dark:border-cyan-500/20 bg-cyan-50/40 dark:bg-cyan-500/5 p-4 space-y-1.5">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" /> Python FastAPI AI Service
            </p>
            <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">{API_CONFIG.AI_BASE_URL}</p>
            <p className="text-slate-500 dark:text-slate-400">Syllabus parsing, Bloom classification, question/rubric generation, and tutoring</p>
          </div>
        </div>
      </div>
    </div>
  );
}
