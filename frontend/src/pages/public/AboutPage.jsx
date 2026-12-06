import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Cpu, ShieldCheck, ArrowRight, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { UNIVERSITY_NAME } from '@/constants';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { Reveal } from '@/components/visuals/Reveal';
import { OutcomeLattice3D } from '@/components/visuals/OutcomeLattice3D';
import { LazyScene3D } from '@/components/visuals/LazyScene3D';

const loadMiniOrbitScene = () => import('@/components/visuals/MiniOrbitScene');

const PILLARS = [
  {
    icon: Award,
    title: 'Academic Rigor',
    text: 'Designed around NCEAC and Washington Accord outcome frameworks for computing and engineering programs.',
    accent: 'from-violet-500 to-indigo-600',
  },
  {
    icon: Cpu,
    title: 'Modular Architecture',
    text: 'Frontend React + Tailwind layer cleanly decoupled from future Spring Boot REST and Python FastAPI AI microservices.',
    accent: 'from-sky-500 to-cyan-600',
  },
  {
    icon: ShieldCheck,
    title: 'Transparency First',
    text: 'Predictive risk scores and NLP extractions include human-in-the-loop faculty approval and explicit confidence indicators.',
    accent: 'from-emerald-500 to-teal-600',
  },
];

export function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-3d-grid opacity-50" />
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl animate-aurora" />
        <div className="absolute top-52 right-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
        <Reveal className="text-center space-y-4">
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            About the Project
          </span>
          <div className="mx-auto h-[180px] w-full max-w-[360px] sm:h-[220px] sm:max-w-[420px]">
            <LazyScene3D
              load={loadMiniOrbitScene}
              className="h-full w-full"
              fallback={<div className="h-full w-full rounded-full bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-cyan-400/10" aria-hidden="true" />}
            />
          </div>
          <h1 className="mx-auto max-w-3xl text-balance text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            AI-Driven <span className="text-gradient-brand">Outcome-Based Education</span> System
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Developed as a Final Year Project at {UNIVERSITY_NAME}, OBE Intelligence bridges academic quality
            assurance, Bloom’s Taxonomy assessment design, and predictive student support.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { value: '3', label: 'Role portals' },
              { value: '6', label: 'Bloom tiers' },
              { value: '4', label: 'CQI stages' },
              { value: '100%', label: 'Explainable AI' },
            ].map((m) => (
              <div key={m.label} className="glass-chip px-4 py-3 text-center">
                <p className="font-display text-2xl font-extrabold text-gradient-brand">{m.value}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{m.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-distant">
          {PILLARS.map((box, index) => {
            const Icon = box.icon;
            return (
              <Reveal key={box.title} delay={index * 90}>
                <Tilt3DCard className="h-full" maxTilt={7}>
                  <div className="saas-card saas-card-hover relative h-full p-6 preserve-3d overflow-hidden">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${box.accent} opacity-80`}
                    />
                    <div
                      className={`h-11 w-11 rounded-xl bg-gradient-to-br ${box.accent} text-white flex items-center justify-center mb-4 shadow-md translate-z-6 ring-1 ring-white/20`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">{box.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{box.text}</p>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="premium-panel relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-3d-grid opacity-40" aria-hidden="true" />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="p-7 sm:p-10">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-400">
                  Final Year Project
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  One connected model for curriculum, assessment, and quality assurance.
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  The platform is intentionally transparent: every AI output is labeled, every prediction is
                  explainable, and every screen maps to a real NCEAC workflow so evaluators can walk the
                  full loop without a backend.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { icon: Layers, label: 'CLO / PLO matrices', value: 'Weighted 1–3' },
                    { icon: GraduationCap, label: 'Role portals', value: 'Admin · Faculty · Student' },
                    { icon: Cpu, label: 'Backend ready', value: 'Spring Boot + FastAPI' },
                    { icon: ShieldCheck, label: 'Accreditation', value: 'NCEAC SAR & CQI' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] p-3.5 backdrop-blur-sm"
                      >
                        <Icon className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                        <p className="mt-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">{item.value}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative h-[300px] sm:h-[360px] lg:h-full lg:min-h-[380px] border-t lg:border-t-0 lg:border-l border-slate-200/60 dark:border-white/10 bg-gradient-to-br from-slate-50/60 to-white/20 dark:from-white/[0.03] dark:to-transparent">
                <div className="relative h-full w-full">
                  <OutcomeLattice3D height="100%" compact />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-cta-gradient p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-elevated">
            <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/25 blur-3xl" />
            <div className="relative">
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                Ready to explore the interactive portals?
              </h3>
              <p className="text-sm text-indigo-100/85 mt-1">
                Open the Admin, Instructor, or Student workspace with connected sample data.
              </p>
            </div>
            <Link
              to="/auth/login"
              className="relative inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#101B35] shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Open the Platform
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
