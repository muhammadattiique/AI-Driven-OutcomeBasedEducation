import React from 'react';
import { Inbox, AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/utils/helpers';

export function LoadingSkeleton({ rows = 4, className }) {
  return (
    <div className={cn('space-y-3 animate-pulse', className)} aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-12 rounded-xl bg-gradient-to-r from-slate-200/80 via-slate-100/90 to-slate-200/80 dark:from-[#16233d] dark:via-[#1b2c4f] dark:to-[#16233d]"
          style={{ animationDelay: `${i * 90}ms` }}
        />
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon = Inbox, title = 'No records found', description, action }) {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden text-center py-14 px-6 rounded-2xl border border-dashed border-slate-300/80 dark:border-[#283a60] bg-gradient-to-b from-slate-50/80 to-white/60 dark:from-[#0d1729]/70 dark:to-[#0a1324]/60">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-violet-400/10 blur-3xl dark:bg-violet-500/15"
      />
      <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-500 text-white flex items-center justify-center mb-4 shadow-glow-violet ring-1 ring-white/30">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="relative text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
      {description && (
        <p className="relative mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-sm">
          {description}
        </p>
      )}
      {action && <div className="relative mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Unable to load data', message, onRetry }) {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden text-center py-10 px-6 rounded-2xl border border-rose-200/80 dark:border-rose-500/30 bg-gradient-to-b from-rose-50/90 to-white/60 dark:from-rose-500/10 dark:to-[#160b14]/40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 h-32 w-32 rounded-full bg-rose-400/15 blur-2xl"
      />
      <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center mb-3 shadow-[0_14px_30px_-14px_rgba(225,29,72,0.65)]">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h3 className="relative text-sm font-bold text-rose-900 dark:text-rose-200">{title}</h3>
      {message && (
        <p className="relative mt-1 text-xs leading-relaxed text-rose-700/90 dark:text-rose-300/90 max-w-md">{message}</p>
      )}
      {onRetry && (
        <button type="button" onClick={onRetry} className="saas-btn-secondary mt-4">
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}
