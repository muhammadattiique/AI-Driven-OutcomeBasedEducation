import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/helpers';

export function BrandLogo({ to = '/', size = 'md', showTagline = false, collapsed = false, className }) {
  const iconSize = size === 'lg' ? 'h-11 w-11' : size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  const content = (
    <div className={cn('inline-flex items-center gap-2.5 group', className)}>
      <div
        className={cn(
          iconSize,
          'relative flex items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-600/35 ring-1 ring-white/25 shrink-0 transition-transform duration-300 group-hover:scale-[1.04]'
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-white/20 to-transparent opacity-70"
        />
        <svg viewBox="0 0 36 36" fill="none" className="relative h-5 w-5" aria-hidden="true">
          <path
            d="M18 5L4 12L18 19L32 12L18 5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M10 15.5V23.5C10 25.5 13.5 28 18 28C22.5 28 26 25.5 26 23.5V15.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="18" cy="12" r="2" fill="#67E8F9" />
          <path d="M29 14V23" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" />
          <circle cx="29" cy="24.5" r="1.5" fill="#6EE7B7" />
        </svg>
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            OBE <span className="text-gradient-brand">Intelligence</span>
          </span>
          {showTagline ? (
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Academic Outcome Analytics
            </span>
          ) : (
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500 mt-0.5">
              PMAS-AAUR
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center rounded-xl focus:outline-none">
      {content}
    </Link>
  );
}
