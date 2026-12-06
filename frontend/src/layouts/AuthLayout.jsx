import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, CheckCircle2, ArrowLeft } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import { LazyScene3D } from '@/components/visuals/LazyScene3D';
import { HeroSceneFallback } from '@/components/visuals/HeroSceneFallback';
import { APP_TAGLINE, UNIVERSITY_NAME } from '@/constants';

const loadAuthGatewayScene = () => import('@/components/visuals/AuthGatewayScene');

/** Only mount the WebGL gateway on the large brand panel — phones get CSS only. */
function AuthGatewayBackdrop() {
  const [desktop, setDesktop] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia('(min-width: 1024px)');
    const handleChange = (event) => setDesktop(event.matches);
    query.addEventListener?.('change', handleChange);
    return () => query.removeEventListener?.('change', handleChange);
  }, []);

  if (!desktop) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <LazyScene3D
        load={loadAuthGatewayScene}
        className="h-full w-full opacity-80"
        fallback={<HeroSceneFallback />}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#101B35]/45 via-[#101B35]/30 to-[#101B35]/90" />
    </div>
  );
}

export function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-transparent">
      {/* Left Brand Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#0A1020] text-white p-8 sm:p-12 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-90" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-3d-grid opacity-40" aria-hidden="true" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-violet-600/35 blur-3xl pointer-events-none" />
        <div className="absolute top-20 -left-16 h-64 w-64 rounded-full bg-cyan-500/25 blur-3xl pointer-events-none" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-500/15 blur-3xl pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />

        {/* Lazy WebGL gateway behind the brand content (desktop only) */}
        <AuthGatewayBackdrop />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-cyan-500 flex items-center justify-center font-bold text-white shadow-lg shadow-violet-600/40 ring-1 ring-white/25">
              OB
            </div>
            <div>
              <p className="font-display text-base font-extrabold tracking-tight">OBE Intelligence</p>
              <p className="text-[11px] text-slate-300">{UNIVERSITY_NAME}</p>
            </div>
          </Link>
        </div>

        <div className="relative z-10 space-y-6 my-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-violet-100 border border-white/15 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Secure Academic Access
          </span>
          <h2 className="font-display text-[2rem] font-extrabold leading-[1.15]">
            {APP_TAGLINE}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Unified academic outcome tracking, NLP syllabus extraction, predictive student analytics, and NCEAC
            accreditation readiness.
          </p>
          <ul className="space-y-3 pt-2">
            {[
              'Role-based Admin, Instructor & Student portals',
              'Secure single sign-on across every workspace',
              'Light, dark and system theme support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-xs text-slate-200">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30 shrink-0">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400 border-t border-white/10 pt-5">
          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Session secured with role-based access control.</span>
        </div>
      </div>

      {/* Right Auth Form Panel */}
      <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 relative">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo to="/" />
          </div>
          <div className="hidden lg:block text-xs text-slate-500 dark:text-slate-400">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 hover:text-violet-600 dark:hover:text-violet-300 font-semibold transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to website
            </Link>
          </div>
          <ThemeSwitcher />
        </div>

        <div className="mx-auto w-full max-w-md my-8">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{title}</h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
          <div className="saas-card p-6 sm:p-8">{children}</div>
        </div>

        <div className="text-center text-xs text-slate-400">
          OBE Intelligence · PMAS-Arid Agriculture University
        </div>
      </div>
    </div>
  );
}
