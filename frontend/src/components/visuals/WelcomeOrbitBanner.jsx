import React from 'react';
import { LazyScene3D } from '@/components/visuals/LazyScene3D';
import { useRoleAccent } from '@/hooks/useRoleAccent';

const loadMiniOrbitScene = () => import('@/components/visuals/MiniOrbitScene');

export function WelcomeOrbitBanner({ eyebrow, title, description, right }) {
  const accent = useRoleAccent();
  return (
    <div className={`relative overflow-hidden rounded-3xl border ${accent.border} bg-gradient-to-r ${accent.gradientSoft} p-5 sm:p-6`}>
      <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full ${accent.pageGlowA} blur-3xl`} />
      <div className={`pointer-events-none absolute bottom-0 left-1/3 h-28 w-28 rounded-full ${accent.pageGlowB} blur-3xl`} />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${accent.text}`}>{eyebrow}</p>
          ) : null}
          <h2 className="mt-1 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
          {description ? <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p> : null}
          {right ? <div className="mt-4 flex flex-wrap gap-2">{right}</div> : null}
        </div>
        <div className="mx-auto h-[140px] w-[180px] shrink-0 sm:mx-0 sm:h-[150px] sm:w-[200px]">
          <LazyScene3D
            load={loadMiniOrbitScene}
            className="h-full w-full"
            fallback={<div className="h-full w-full rounded-full bg-gradient-to-br from-violet-500/10 to-cyan-400/10" aria-hidden="true" />}
          />
        </div>
      </div>
    </div>
  );
}
