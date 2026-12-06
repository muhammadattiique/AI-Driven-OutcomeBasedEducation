import React from 'react';
import { Link } from 'react-router-dom';
import { FileUp, Cpu, BarChart3, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { Reveal } from '@/components/visuals/Reveal';
import { LazyScene3D } from '@/components/visuals/LazyScene3D';

const loadMiniOrbitScene = () => import('@/components/visuals/MiniOrbitScene');

const STEPS = [
  {
    icon: FileUp,
    step: 'Stage 1',
    title: 'Curriculum & Syllabus Ingestion',
    detail:
      'Departments define Programs and PLOs. Instructors upload course syllabi into the NLP Parser to extract CLOs and classify Bloom cognitive levels.',
    accent: 'from-violet-500 to-indigo-600',
    soft: 'bg-violet-50 dark:bg-violet-500/10',
  },
  {
    icon: Cpu,
    step: 'Stage 2',
    title: 'Blueprint Design & Assessment',
    detail:
      'Instructors create assessment blueprints linking each question to a CLO, Bloom level, and weightage, assisted by AI Question & Rubric generators.',
    accent: 'from-sky-500 to-blue-600',
    soft: 'bg-sky-50 dark:bg-sky-500/10',
  },
  {
    icon: BarChart3,
    step: 'Stage 3',
    title: 'Marks Capture & Attainment Computation',
    detail:
      'Question-wise marks are entered or imported via CSV. The system computes individual and cohort CLO/PLO attainment and updates student Competency Radars.',
    accent: 'from-cyan-500 to-teal-600',
    soft: 'bg-cyan-50 dark:bg-cyan-500/10',
  },
  {
    icon: CheckCircle2,
    step: 'Stage 4',
    title: 'Predictive Intervention & NCEAC CQI',
    detail:
      'Early-warning predictions surface at-risk learners and weak CLOs, triggering student remedial paths and HOD-approved CQI documentation for SAR cycles.',
    accent: 'from-emerald-500 to-teal-600',
    soft: 'bg-emerald-50 dark:bg-emerald-500/10',
  },
];

const METRICS = [
  { value: '4', label: 'Closed-loop stages' },
  { value: '6', label: 'Bloom cognitive tiers' },
  { value: '1–3', label: 'CLO → PLO weights' },
  { value: '100%', label: 'Transparent AI labeling' },
];

export function HowItWorksPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-3d-grid opacity-50" />
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500/15 via-blue-500/10 to-emerald-400/12 blur-3xl animate-aurora" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            Closed-Loop Architecture
          </span>
          <div className="mx-auto mt-4 h-[170px] w-full max-w-[340px] sm:h-[210px] sm:max-w-[400px]">
            <LazyScene3D
              load={loadMiniOrbitScene}
              className="h-full w-full"
              fallback={<div className="h-full w-full rounded-full bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-cyan-400/10" aria-hidden="true" />}
            />
          </div>
          <h1 className="mt-4 text-balance text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            How <span className="text-gradient-brand">OBE Intelligence</span> Works
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            A closed-loop Continuous Quality Improvement architecture from syllabus to accreditation.
          </p>
        </Reveal>

        <div className="relative">
          {/* Glowing timeline rail */}
          <div
            className="pointer-events-none absolute left-[27px] top-4 bottom-8 w-px bg-gradient-to-b from-violet-500/70 via-cyan-500/50 to-emerald-400/60 sm:left-[31px]"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {STEPS.map((s, index) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.step} delay={index * 80}>
                  <div className="relative flex items-start gap-5 sm:gap-7">
                    <div
                      className={`relative z-10 mt-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${s.accent} text-white shadow-glow-indigo ring-4 ring-[#f8f7ff] dark:ring-[#060b18]`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <Tilt3DCard className="w-full" maxTilt={4} scaleOnHover={1.008}>
                      <div className="saas-card-hover relative overflow-hidden p-5 sm:p-6">
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${s.accent} opacity-80`}
                        />
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex rounded-full ${s.soft} px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300`}>
                            {s.step}
                          </span>
                        </div>
                        <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">{s.title}</h2>
                        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {s.detail}
                        </p>
                      </div>
                    </Tilt3DCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 perspective-distant">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="glass-chip group p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <p className="font-display text-2xl font-extrabold text-gradient-brand">{m.value}</p>
                <p className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{m.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet-200/60 dark:border-violet-400/20 bg-gradient-to-br from-violet-50 via-white to-cyan-50 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/[0.08] p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  See the loop close in the live workspace.
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Every stage ships with connected sample data, so you can follow a cohort end to end.
                </p>
              </div>
              <Link to="/auth/login" className="saas-btn-primary shrink-0 px-6 py-3">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
