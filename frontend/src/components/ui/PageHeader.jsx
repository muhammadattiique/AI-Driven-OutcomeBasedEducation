import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { useRoleAccent } from '@/hooks/useRoleAccent';

export function PageHeader({ title, subtitle, breadcrumbs = [], actions, demoBadge = false, className }) {
  const accent = useRoleAccent();
  return (
    <div className={cn('mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="min-w-0">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 backdrop-blur-md"
          >
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={bc.label}>
                {idx > 0 && <ChevronRight className="h-3 w-3 text-slate-400 dark:text-slate-500" />}
                {bc.to ? (
                  <Link
                    to={bc.to}
                    className={`rounded-full px-0.5 ${accent.textHover} transition-colors`}
                  >
                    {bc.label}
                  </Link>
                ) : (
                  <span className={`${accent.text} font-semibold`}>{bc.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <span
            aria-hidden="true"
            className={`h-9 w-1.5 rounded-full bg-gradient-to-b ${accent.bar}`}
          />
          <h1 className="font-display text-[1.6rem] sm:text-[1.85rem] leading-tight font-extrabold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h1>
          {demoBadge && (
            <span className={`inline-flex items-center gap-1 rounded-full border ${accent.border} bg-gradient-to-r ${accent.gradientSoft} px-2.5 py-0.5 text-[11px] font-semibold ${accent.text}`}>
              <Sparkles className="h-3 w-3" />
              Interactive
            </span>
          )}
        </div>
        {subtitle && (
          <p className="mt-2 pl-[1.375rem] text-sm leading-relaxed text-slate-500 dark:text-slate-400 max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}
