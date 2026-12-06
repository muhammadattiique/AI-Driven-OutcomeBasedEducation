import React from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react';
import { cn } from '@/utils/helpers';

const VARIANTS = {
  success: {
    classes:
      'bg-emerald-50/90 text-emerald-700 border-emerald-200/80 ring-emerald-500/15 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30 dark:ring-emerald-400/20',
    icon: CheckCircle2,
  },
  warning: {
    classes:
      'bg-amber-50/90 text-amber-700 border-amber-200/80 ring-amber-500/15 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30 dark:ring-amber-400/20',
    icon: AlertTriangle,
  },
  danger: {
    classes:
      'bg-rose-50/90 text-rose-700 border-rose-200/80 ring-rose-500/15 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/30 dark:ring-rose-400/20',
    icon: AlertCircle,
  },
  info: {
    classes:
      'bg-cyan-50/90 text-cyan-700 border-cyan-200/80 ring-cyan-500/15 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/30 dark:ring-cyan-400/20',
    icon: Info,
  },
  indigo: {
    classes:
      'bg-violet-50/90 text-violet-700 border-violet-200/80 ring-violet-500/15 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30 dark:ring-violet-400/20',
    icon: Info,
  },
  neutral: {
    classes:
      'bg-slate-100/90 text-slate-700 border-slate-200 ring-slate-500/10 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700 dark:ring-slate-500/10',
    icon: Clock,
  },
};

export function StatusBadge({ label, variant = 'neutral', showIcon = true, className }) {
  const cfg = VARIANTS[variant] || VARIANTS.neutral;
  const Icon = cfg.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.01em] ring-1 ring-inset whitespace-nowrap backdrop-blur-sm',
        cfg.classes,
        className
      )}
    >
      {showIcon && <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
