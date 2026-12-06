import React from 'react';

/**
 * Premium-looking CSS stand-in for the WebGL hero. Used while the lazy three.js
 * bundle loads, when WebGL is unavailable, or if the GPU context fails.
 */
export function HeroSceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="relative h-52 w-52 sm:h-64 sm:w-64">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/35 via-fuchsia-500/20 to-cyan-400/25 blur-2xl" />
        <div className="absolute inset-4 rounded-full border border-violet-300/40 dark:border-violet-300/25" />
        <div className="absolute inset-0 rounded-full border border-cyan-400/25 dark:border-cyan-300/20 animate-spin-slow" />
        <div className="absolute inset-6 rounded-full border border-fuchsia-400/20 dark:border-fuchsia-300/15 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
        <div className="absolute inset-12 rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-500 shadow-glow-violet ring-1 ring-white/25" />
        <div className="absolute inset-14 rounded-full bg-gradient-to-tr from-white/30 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/95 blur-[1px] shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
        <span className="absolute -right-3 top-8 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
        <span className="absolute -left-1 bottom-10 h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.9)]" />
        <span className="absolute right-6 -bottom-2 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
        <span className="absolute left-8 top-0 h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_14px_rgba(232,121,249,0.9)]" />
      </div>
    </div>
  );
}

export default HeroSceneFallback;
