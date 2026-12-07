import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/utils/helpers';

export const CHART_COLORS = {
  violet: '#7C3AED',
  indigo: '#5B54F0',
  cyan: '#06B6D4',
  teal: '#14B8A6',
  emerald: '#10B981',
  lime: '#84CC16',
  amber: '#F59E0B',
  orange: '#F97316',
  rose: '#F43F5E',
  fuchsia: '#D946EF',
  slate: '#94A3B8',
};

export const CHART_SERIES = [
  CHART_COLORS.violet,
  CHART_COLORS.cyan,
  CHART_COLORS.emerald,
  CHART_COLORS.amber,
  CHART_COLORS.rose,
  CHART_COLORS.indigo,
];

export function useChartTheme() {
  const { isDark } = useTheme();
  return {
    gridStroke: isDark ? '#223258' : '#E7E3F5',
    tickFill: isDark ? '#94A3B8' : '#646B81',
    cursorFill: isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(124, 58, 237, 0.06)',
    legendStyle: { fontSize: '12px', color: isDark ? '#CBD5E1' : '#475569' },
    tooltipStyle: {
      backgroundColor: isDark ? '#15223F' : '#FFFFFF',
      borderColor: isDark ? '#2E4370' : '#E5E1F2',
      borderWidth: '1px',
      borderRadius: '12px',
      color: isDark ? '#F1F5F9' : '#0F172A',
      fontSize: '12px',
      fontWeight: 500,
      boxShadow: '0 18px 40px -18px rgba(76, 29, 149, 0.45)',
      padding: '10px 12px',
    },
    colors: CHART_COLORS,
  };
}

export function ChartCard({ title, subtitle, action, children, height = 'h-72', className, ariaDescription, accent = 'violet' }) {
  const accentBar = {
    violet: 'from-fuchsia-500 via-violet-500 to-indigo-500',
    indigo: 'from-violet-500 via-indigo-500 to-blue-500',
    blue: 'from-blue-500 via-sky-500 to-cyan-500',
    cyan: 'from-cyan-400 via-sky-500 to-blue-500',
    teal: 'from-teal-400 via-cyan-500 to-emerald-500',
    emerald: 'from-emerald-400 via-teal-500 to-cyan-500',
    amber: 'from-amber-400 via-orange-500 to-rose-500',
    rose: 'from-rose-500 via-fuchsia-500 to-violet-500',
    navy: 'from-slate-600 via-slate-800 to-slate-900',
  }[accent] || 'from-fuchsia-500 via-violet-500 to-indigo-500';

  return (
    <section
      aria-label={title}
      aria-description={ariaDescription}
      className={cn('saas-card group flex flex-col overflow-hidden p-5', className)}
    >
      <span aria-hidden="true" className={cn('absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-80', accentBar)} />
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className={cn('w-full min-w-0', height)}>{children}</div>
    </section>
  );
}
