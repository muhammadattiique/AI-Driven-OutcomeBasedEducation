import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';

const ACCENTS = {
  indigo: {
    tile: 'bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-violet-600/30',
    bar: 'from-violet-500 via-indigo-500 to-blue-500',
    halo: 'bg-violet-500/15',
    ring: 'ring-violet-500/20 dark:ring-violet-400/25',
  },
  violet: {
    tile: 'bg-gradient-to-br from-fuchsia-500 via-violet-600 to-indigo-600 text-white shadow-lg shadow-fuchsia-600/30',
    bar: 'from-fuchsia-500 via-violet-500 to-indigo-500',
    halo: 'bg-fuchsia-500/15',
    ring: 'ring-fuchsia-500/20 dark:ring-fuchsia-400/25',
  },
  blue: {
    tile: 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-sky-600/30',
    bar: 'from-sky-400 via-blue-500 to-indigo-500',
    halo: 'bg-sky-500/15',
    ring: 'ring-sky-500/20 dark:ring-sky-400/25',
  },
  cyan: {
    tile: 'bg-gradient-to-br from-cyan-400 via-sky-500 to-teal-500 text-white shadow-lg shadow-cyan-500/30',
    bar: 'from-cyan-400 via-sky-400 to-teal-500',
    halo: 'bg-cyan-500/15',
    ring: 'ring-cyan-500/20 dark:ring-cyan-400/25',
  },
  emerald: {
    tile: 'bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white shadow-lg shadow-emerald-600/30',
    bar: 'from-emerald-400 via-teal-500 to-cyan-500',
    halo: 'bg-emerald-500/15',
    ring: 'ring-emerald-500/20 dark:ring-emerald-400/25',
  },
  amber: {
    tile: 'bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white shadow-lg shadow-amber-500/30',
    bar: 'from-amber-400 via-orange-500 to-rose-500',
    halo: 'bg-amber-500/15',
    ring: 'ring-amber-500/20 dark:ring-amber-400/25',
  },
  red: {
    tile: 'bg-gradient-to-br from-rose-500 via-red-500 to-orange-500 text-white shadow-lg shadow-rose-600/30',
    bar: 'from-rose-500 via-red-500 to-orange-500',
    halo: 'bg-rose-500/15',
    ring: 'ring-rose-500/20 dark:ring-rose-400/25',
  },
  navy: {
    tile: 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 text-white shadow-lg shadow-slate-900/30',
    bar: 'from-slate-600 via-slate-800 to-slate-900',
    halo: 'bg-slate-500/15',
    ring: 'ring-slate-500/20 dark:ring-slate-400/25',
  },
};

export function StatCard({ title, value, subtitle, icon: Icon, trend, trendUp = true, accent = 'indigo', className }) {
  const theme = ACCENTS[accent] || ACCENTS.indigo;

  return (
    <div
      className={cn(
        'saas-card saas-card-hover card-sheen group relative overflow-hidden p-5 flex flex-col justify-between gap-4',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-100 opacity-80',
          theme.halo
        )}
      />
      <span
        aria-hidden="true"
        className={cn('absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90', theme.bar)}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 truncate">
            {title}
          </p>
          <p className="mt-2 font-display text-[2rem] leading-none font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={value} />
          </p>
        </div>
        {Icon && (
          <div
            className={cn(
              'h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 ring-1 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105',
              theme.tile,
              theme.ring
            )}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="relative flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-white/10">
          {subtitle && (
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">{subtitle}</span>
          )}
          {trend && (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold shrink-0 ring-1 ring-inset',
                trendUp
                  ? 'bg-emerald-50 text-emerald-700 ring-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/25'
                  : 'bg-rose-50 text-rose-700 ring-rose-500/20 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/25'
              )}
            >
              {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
