import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileSearch,
  Network,
  ClipboardList,
  PenSquare,
  Sparkles,
  BrainCircuit,
  Bot,
  ShieldCheck,
  Radar,
  ArrowRight,
  MousePointer2,
  CheckCircle2,
} from 'lucide-react';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { Reveal } from '@/components/visuals/Reveal';
import { OutcomeLattice3D } from '@/components/visuals/OutcomeLattice3D';

const FEATURE_LIST = [
  { icon: Network, title: 'Interactive CLO-to-PLO Matrix', desc: 'Configure correlation weights (1–3) across courses and visualize program-level attainment rollups.', accent: 'from-violet-500 to-indigo-600' },
  { icon: FileSearch, title: 'NLP Syllabus Parser', desc: 'Upload PDF/DOCX syllabi to extract CLOs, action verbs, and Bloom’s cognitive tiers with manual verification.', accent: 'from-cyan-400 to-sky-600' },
  { icon: ClipboardList, title: 'Assessment Blueprint Builder', desc: 'Assemble quizzes, assignments, midterms, and finals with question-level CLO and Bloom validation.', accent: 'from-emerald-500 to-teal-600' },
  { icon: PenSquare, title: 'Spreadsheet Marks Entry', desc: 'Fast keyboard-friendly marks entry with max-mark bounds, draft saving, and CSV import/export.', accent: 'from-amber-400 to-orange-600' },
  { icon: Sparkles, title: 'AI Question & Rubric Studio', desc: 'Generate Bloom-calibrated questions and multi-level evaluation rubrics ready for faculty approval.', accent: 'from-fuchsia-500 to-violet-600' },
  { icon: BrainCircuit, title: 'Predictive Risk Analytics', desc: 'Flag students trending below outcome benchmarks with contributing factor breakdowns.', accent: 'from-rose-500 to-fuchsia-600' },
  { icon: Radar, title: 'Student Competency Radar', desc: 'Visual radar charts comparing individual student mastery against program KPI targets.', accent: 'from-sky-500 to-blue-600' },
  { icon: Bot, title: 'Role-Aware RAG Chatbot', desc: 'Dedicated full-page academic assistant tailored for Administrators, Instructors, and Students.', accent: 'from-indigo-500 to-violet-600' },
  { icon: ShieldCheck, title: 'NCEAC SAR & CQI Hub', desc: 'Track criterion compliance, upload evidence artifacts, and monitor CQI corrective action loops.', accent: 'from-teal-500 to-emerald-600' },
];

export function FeaturesPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-3d-grid opacity-50" />
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl animate-aurora" />
        <div className="absolute top-40 -left-24 h-64 w-64 rounded-full bg-fuchsia-400/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10">
          <Reveal>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Platform Capabilities
            </span>
            <h1 className="mt-5 text-balance text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Complete OBE Lifecycle &{' '}
              <span className="text-gradient-brand">AI Capabilities</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every module is built with full light and dark treatment, a backend-ready service layer,
              and a connected data model that keeps outcomes in sync end to end.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/auth/login" className="group saas-btn-primary px-5 py-2.5 text-sm">
                Explore the Platform
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/how-it-works" className="saas-btn-secondary px-5 py-2.5 text-sm">
                See the workflow
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              {['CLO / PLO matrices', 'Bloom-aligned blueprints', 'NCEAC SAR evidence'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="premium-panel relative p-3">
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-3d-grid opacity-40" aria-hidden="true" />
              <div className="relative rounded-2xl bg-gradient-to-b from-slate-50/80 to-white/40 dark:from-white/[0.03] dark:to-transparent overflow-hidden ring-1 ring-slate-100/80 dark:ring-white/[0.05]">
                <OutcomeLattice3D height={300} />
              </div>
              <span className="pointer-events-none absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full glass-chip px-2.5 py-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                <MousePointer2 className="h-3 w-3" />
                Drag to orbit
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-distant">
          {FEATURE_LIST.map((f, index) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(index % 3) * 80}>
                <Tilt3DCard className="h-full" maxTilt={6}>
                  <div className="saas-card-hover group relative h-full p-6 preserve-3d overflow-hidden">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${f.accent} opacity-80`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${f.accent} text-white flex items-center justify-center mb-4 shadow-md translate-z-6 ring-1 ring-white/20`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">{f.title}</h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.desc}</p>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet-200/60 dark:border-violet-400/20 bg-gradient-to-r from-violet-50 via-white to-cyan-50 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/[0.08] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-400/20 blur-3xl" />
            <div className="relative">
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Built around the workflows your faculty already run.
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                From first syllabus upload to a signed-off SAR, every screen maps to a real NCEAC step.
              </p>
            </div>
            <Link to="/auth/login" className="relative saas-btn-primary shrink-0 px-5 py-2.5">
              Explore the Platform
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
