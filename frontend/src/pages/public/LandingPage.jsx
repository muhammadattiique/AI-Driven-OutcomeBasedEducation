import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  FileSearch,
  Bot,
  BarChart3,
  GraduationCap,
  Users,
  Building2,
  CheckCircle2,
  ChevronDown,
  Layers,
  MousePointer2,
  Network,
  Gauge,
  Cpu,
} from 'lucide-react';
import { ROLES, UNIVERSITY_NAME } from '@/constants';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { Scene3D } from '@/components/visuals/Scene3D';
import { Reveal } from '@/components/visuals/Reveal';
import { OutcomeLattice3D } from '@/components/visuals/OutcomeLattice3D';

const FAQS = [
  {
    q: 'How does OBE Intelligence automate CLO and PLO attainment?',
    a: 'Faculty map assessment questions to Course Learning Outcomes (CLOs) and Bloom’s Taxonomy levels. Once marks are recorded, the platform calculates individual and cohort attainment against Program Learning Outcomes (PLOs) in real time.',
  },
  {
    q: 'How does the NLP Syllabus Parser assist instructors?',
    a: 'Instructors upload PDF or DOCX course syllabi. The NLP pipeline extracts learning outcome statements, identifies action verbs, classifies cognitive levels across Bloom’s 6 tiers (Remember to Create), and suggests PLO mappings for faculty review.',
  },
  {
    q: 'Is this built specifically for NCEAC accreditation workflows?',
    a: 'Yes. The Admin/HOD workspace includes Criterion-by-Criterion compliance tracking, structured evidence management, Self-Assessment Report (SAR) generation, and Continuous Quality Improvement (CQI) action plans aligned with NCEAC guidelines.',
  },
  {
    q: 'How does the platform integrate with university systems?',
    a: 'Every workflow runs through centralised service modules, so connecting the Spring Boot and Python FastAPI backends requires configuration rather than rewrites. Data contracts are versioned and documented for integration.',
  },
];

const PORTALS = [
  {
    role: ROLES.ADMIN,
    icon: Building2,
    title: 'Admin / HOD Portal',
    desc: 'Departmental oversight, CLO/PLO matrix governance, NCEAC SAR readiness, CQI action plans, and evidence management.',
    points: ['Institutional Attainment Analytics', 'NCEAC Criterion Compliance', 'CQI & Evidence Management'],
    accent: 'from-violet-600 via-indigo-600 to-blue-600',
    glow: 'shadow-violet-600/25',
  },
  {
    role: ROLES.INSTRUCTOR,
    icon: Users,
    title: 'Instructor Portal',
    desc: 'NLP syllabus parsing, Bloom-aligned assessment blueprints, spreadsheet marks entry, and AI question & rubric studio.',
    points: ['NLP Syllabus-to-CLO Parser', 'Question-wise Marks & Gradebook', 'AI Question & Rubric Generator'],
    accent: 'from-cyan-500 via-sky-500 to-blue-600',
    glow: 'shadow-cyan-500/25',
  },
  {
    role: ROLES.STUDENT,
    icon: GraduationCap,
    title: 'Student Portal',
    desc: 'Personal CLO/PLO mastery, interactive Competency Radar, predictive risk indicators, remedial learning, and AI Tutor.',
    points: ['PLO Competency Radar', 'Predictive Early Warning', '24/7 RAG AI Tutor'],
    accent: 'from-emerald-500 via-teal-500 to-cyan-600',
    glow: 'shadow-emerald-500/25',
  },
];

const CAPABILITIES = [
  { icon: Layers, title: 'CLO / PLO Automation', desc: 'Interactive weighted mapping matrices that propagate assessment marks directly into PLO attainment.', accent: 'from-violet-500 to-indigo-600' },
  { icon: FileSearch, title: 'NLP Syllabus Parsing', desc: 'Extract CLOs, action verbs, and Bloom’s 6 cognitive levels directly from uploaded PDF/DOCX syllabi.', accent: 'from-cyan-400 to-sky-600' },
  { icon: BrainCircuit, title: 'Predictive Risk Analytics', desc: 'Identify at-risk learners early with transparent contributing factors and remedial recommendations.', accent: 'from-fuchsia-500 to-violet-600' },
  { icon: Bot, title: 'Role-Aware RAG Chatbot', desc: 'Context-sensitive academic assistant supporting NCEAC compliance, rubric drafting, and student tutoring.', accent: 'from-amber-400 to-orange-600' },
  { icon: ShieldCheck, title: 'NCEAC Accreditation Hub', desc: 'Track criteria compliance, manage course folder evidence, and generate SAR & CQI documentation.', accent: 'from-emerald-500 to-teal-600' },
  { icon: BarChart3, title: 'Cohort & Trend Insights', desc: 'Compare departments, semesters, and Bloom cognitive distributions with responsive visual analytics.', accent: 'from-rose-500 to-fuchsia-600' },
];

const WORKFLOW = [
  { step: '01', title: 'Parse & Map Outcomes', desc: 'Extract CLOs from course syllabi and map them to program PLOs (1–3 weights).', accent: 'from-violet-500 to-indigo-600' },
  { step: '02', title: 'Design Blueprints', desc: 'Build quizzes, midterms, and finals with Bloom-tagged questions and AI rubrics.', accent: 'from-sky-500 to-blue-600' },
  { step: '03', title: 'Capture & Compute', desc: 'Enter question-wise scores to automatically compute CLO/PLO attainment.', accent: 'from-cyan-500 to-teal-600' },
  { step: '04', title: 'Close the CQI Loop', desc: 'Flag at-risk students, assign remedial paths, and export NCEAC SAR evidence.', accent: 'from-emerald-500 to-teal-600' },
];

const HERO_CHIPS = [
  {
    label: 'CLO Attainment',
    value: '75.4%',
    dot: 'bg-emerald-400',
    className: 'left-0 top-6 sm:left-2 lg:-left-4',
    motion: 'animate-float-slow',
    delay: '0s',
  },
  {
    label: 'PLO Attainment',
    value: '74.2%',
    dot: 'bg-sky-400',
    className: 'right-0 top-24 lg:-right-2',
    motion: 'animate-float-medium',
    delay: '0.8s',
  },
  {
    label: 'AI Risk Watch',
    value: '4 flagged',
    dot: 'bg-amber-400',
    className: 'bottom-24 left-2 lg:left-0',
    motion: 'animate-float-fast',
    delay: '1.4s',
  },
  {
    label: 'NCEAC Status',
    value: 'SAR Ready',
    dot: 'bg-indigo-400',
    className: 'bottom-6 right-2 lg:right-0',
    motion: 'animate-float-slow',
    delay: '0.4s',
  },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* HERO                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-hero-mesh" />
          <div className="absolute inset-0 bg-3d-grid opacity-60" />
          <div className="absolute -top-48 left-1/2 h-[560px] w-[min(1150px,112vw)] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-500/25 via-fuchsia-500/15 to-cyan-400/25 blur-3xl animate-aurora" />
          <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-emerald-400/12 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-center gap-10 lg:gap-6">
            {/* Copy */}
            <div className="text-center lg:text-left">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 dark:border-violet-400/25 bg-white/80 dark:bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-200 shadow-soft backdrop-blur-xl mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500" />
                  </span>
                  <span>Outcome Intelligence · {UNIVERSITY_NAME}</span>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mx-auto lg:mx-0 max-w-2xl text-balance font-display text-4xl sm:text-5xl xl:text-[3.65rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.06]">
                  Intelligent{' '}
                  <span className="relative inline-block">
                    <span className="text-gradient-brand">Outcome-Based</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 12"
                      className="absolute -bottom-1.5 left-0 h-3 w-full text-violet-400/70"
                      preserveAspectRatio="none"
                    >
                      <path d="M2 8c40-6 90-7 196-2" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>{' '}
                  Education.
                  <span className="block mt-2 text-slate-800 dark:text-slate-200">
                    Measurable Academic Excellence.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  Automate academic outcome tracking, understand student performance, identify learning
                  gaps, and simplify NCEAC accreditation with an intelligent academic platform.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                  <Link
                    to="/auth/login"
                    className="group saas-btn-primary px-6 py-3 text-sm"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link to="/features" className="saas-btn-secondary px-6 py-3 text-sm">
                    Explore Features
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold">Sign in to your workspace:</span>
                  {PORTALS.map((portal) => (
                    <Link
                      key={portal.role}
                      to="/auth/login"
                      className="rounded-lg border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.05] px-3 py-1 font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-400 hover:-translate-y-0.5 hover:text-violet-700 dark:hover:text-white transition-all duration-150 shadow-soft"
                    >
                      {portal.role === ROLES.ADMIN ? 'Admin / HOD' : portal.role === ROLES.INSTRUCTOR ? 'Instructor' : 'Student'}
                    </Link>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={380}>
                <div className="mt-8 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
                  {[
                    { value: '3', label: 'Role portals' },
                    { value: '4', label: 'CQI stages' },
                    { value: '6', label: 'Bloom tiers' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-3 py-2.5 text-center backdrop-blur-md"
                    >
                      <p className="font-display text-lg font-extrabold text-gradient-brand">{m.value}</p>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">{m.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* WebGL stage */}
            <Reveal delay={180} className="relative">
              <div className="relative mx-auto h-[340px] w-full max-w-[560px] sm:h-[420px] lg:h-[520px]">
                <div className="absolute inset-x-6 bottom-4 h-24 rounded-[50%] bg-indigo-500/25 blur-3xl dark:bg-indigo-500/35" />
                <div className="absolute inset-10 rounded-full border border-white/50 dark:border-white/[0.07] bg-white/20 dark:bg-white/[0.02] backdrop-blur-[2px]" />
                <Scene3D className="relative h-full w-full" />

                {HERO_CHIPS.map((chip) => (
                  <div
                    key={chip.label}
                    className={`pointer-events-none absolute ${chip.className} ${chip.motion} hidden sm:block`}
                    style={{ animationDelay: chip.delay }}
                  >
                    <div className="glass-chip px-3 py-1.5 sm:px-3.5 sm:py-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                        <span className={`h-1.5 w-1.5 rounded-full ${chip.dot}`} />
                        {chip.label}
                      </div>
                      <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{chip.value}</p>
                    </div>
                  </div>
                ))}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
                  <span className="glass-chip inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    <MousePointer2 className="h-3 w-3" />
                    Live outcome model
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Product workspace — floating above the page */}
          <Reveal delay={120} className="mt-14 sm:mt-16">
            <div className="relative mx-auto max-w-5xl">
              <div className="pointer-events-none absolute -inset-x-8 -top-6 h-28 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/30" />
              <div className="premium-panel relative p-3 sm:p-5 text-left">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      OBE Intelligence Workspace
                    </span>
                  </div>
                  <span className="hidden sm:inline rounded-full bg-gradient-to-r from-violet-50 to-cyan-50 dark:from-violet-500/15 dark:to-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300 ring-1 ring-inset ring-violet-200/60 dark:ring-violet-400/20">
                    CS-601 · BS-SE
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'CLO Attainment Avg', val: '75.4%', badge: 'Above 65% KPI' },
                    { label: 'PLO Attainment Avg', val: '74.2%', badge: 'NCEAC Ready' },
                    { label: 'Active Courses', val: '5 Active', badge: 'Fall 2026' },
                    { label: 'AI Risk Watch', val: '4 Flagged', badge: 'Early Warning' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="group rounded-2xl border border-slate-100 dark:border-white/10 bg-gradient-to-b from-slate-50/90 to-white/60 dark:from-white/[0.04] dark:to-white/[0.01] p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-violet-200 dark:hover:border-violet-400/35 hover:shadow-card"
                    >
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                      <p className="mt-1 font-display text-xl font-extrabold text-slate-900 dark:text-white">{stat.val}</p>
                      <p className="mt-1 text-[11px] font-semibold text-violet-600 dark:text-violet-400">{stat.badge}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 rounded-2xl border border-slate-100 dark:border-white/10 bg-gradient-to-b from-slate-50/60 to-white/30 dark:from-white/[0.03] dark:to-transparent p-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        CS-601 CLO Attainment vs Target
                      </p>
                      <span className="text-[11px] text-slate-400">Target: 65%</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { clo: 'CLO-1 (Understand — C2)', pct: 84.5, color: 'from-emerald-400 to-teal-500' },
                        { clo: 'CLO-2 (Analyze — C4)', pct: 73.8, color: 'from-violet-500 to-indigo-500' },
                        { clo: 'CLO-3 (Design — C6)', pct: 64.2, color: 'from-amber-400 to-orange-500' },
                        { clo: 'CLO-4 (Evaluate — C5)', pct: 81.9, color: 'from-sky-400 to-blue-500' },
                      ].map((item) => (
                        <div key={item.clo}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-medium text-slate-700 dark:text-slate-300">{item.clo}</span>
                            <span className="font-bold text-slate-900 dark:text-white tabular-nums">{item.pct}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                            <div className={`h-full rounded-full bg-gradient-to-r ${item.color}`} style={{ width: `${item.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-violet-100 dark:border-violet-400/20 bg-gradient-to-br from-violet-50/90 via-white to-cyan-50/50 dark:from-violet-500/12 dark:via-transparent dark:to-cyan-500/[0.06] p-4 flex flex-col justify-between">
                    <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-400/20 blur-2xl" />
                    <div className="relative">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 dark:text-violet-300">
                        <Bot className="h-3.5 w-3.5" />
                        CQI Insight
                      </span>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        CLO-3 (Design Software Solutions) is 0.8% below the 65% KPI benchmark. Recommended:
                        assign Clean Architecture studio lab before Final Exam.
                      </p>
                    </div>
                    <Link
                      to="/auth/login"
                      className="relative mt-4 w-full saas-btn-navy text-xs py-2"
                    >
                      Open Live Workspace
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* THREE PORTALS                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-16 sm:py-20 border-t border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#08101f]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Unified Academic Ecosystem</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Three Dedicated Role Portals
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Purpose-built interfaces for Heads of Department, Faculty Instructors, and Students.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-distant">
            {PORTALS.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 90} className="h-full">
                  <Tilt3DCard className="h-full" maxTilt={8}>
                    <div className="saas-card-hover group relative h-full p-6 flex flex-col justify-between preserve-3d overflow-hidden">
                      <span
                        className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${card.accent}`}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-70"
                      />
                      <div>
                        <div
                          className={`relative h-12 w-12 rounded-2xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center mb-4 shadow-lg ${card.glow} translate-z-6 ring-1 ring-white/25`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{card.title}</h3>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{card.desc}</p>
                        <ul className="mt-4 space-y-2">
                          {card.points.map((pt) => (
                            <li key={pt} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        to="/auth/login"
                        className="mt-6 w-full saas-btn-secondary justify-between group/btn"
                      >
                        <span>Explore {card.title}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* INTERACTIVE 3D LATTICE                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
          <div className="absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-emerald-400/12 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-fuchsia-400/10 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <Reveal>
            <span className="eyebrow">Connected Intelligence Graph</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Every outcome, connected in{' '}
              <span className="text-gradient-brand">three dimensions.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              CLOs, PLOs, Bloom levels, AI predictions and NCEAC evidence are not separate tables — they
              form one living lattice. Change a question weight, and attainment ripples through the whole
              graph instantly.
            </p>

            <div className="mt-7 space-y-4">
              {[
                {
                  icon: Network,
                  title: 'Live attainment propagation',
                  text: 'Question → CLO → PLO updates recalculate the lattice as marks are captured.',
                  tile: 'from-violet-500 to-indigo-600',
                },
                {
                  icon: Gauge,
                  title: 'Risk signals in context',
                  text: 'At-risk students and weak outcomes surface against the exact benchmark they miss.',
                  tile: 'from-cyan-500 to-sky-600',
                },
                {
                  icon: Cpu,
                  title: 'AI mapped, faculty approved',
                  text: 'NLP suggestions arrive with confidence scores and human-in-the-loop review.',
                  tile: 'from-emerald-500 to-teal-600',
                },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.title} className="flex items-start gap-3.5">
                    <div className={`h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br ${row.tile} text-white flex items-center justify-center shadow-md ring-1 ring-white/20`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{row.title}</p>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {row.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="premium-panel relative p-3 overflow-hidden">
              <div className="pointer-events-none absolute inset-0 bg-3d-grid opacity-40" aria-hidden="true" />
              <div className="relative rounded-2xl bg-gradient-to-b from-slate-50/80 to-white/40 dark:from-white/[0.03] dark:to-transparent overflow-hidden ring-1 ring-slate-100/80 dark:ring-white/[0.05]">
                <div className="flex items-center justify-between px-4 pt-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                    Outcome Lattice
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live graph
                  </span>
                </div>
                <OutcomeLattice3D height={380} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CAPABILITIES                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-16 sm:py-20 border-t border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-[#08101f]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Platform Capabilities</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Intelligent Capabilities Built for Accreditation
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Eliminate manual spreadsheet stitching across syllabi, assessments, and quality assurance.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 perspective-distant">
            {CAPABILITIES.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={(index % 3) * 90}>
                  <Tilt3DCard className="h-full" maxTilt={6}>
                    <div className="saas-card saas-card-hover group relative h-full p-6 preserve-3d overflow-hidden">
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${feat.accent} opacity-80`}
                      />
                      <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${feat.accent} text-white flex items-center justify-center mb-4 shadow-md translate-z-6 ring-1 ring-white/20`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{feat.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{feat.desc}</p>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* WORKFLOW                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Continuous Quality Improvement</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              End-to-End OBE Workflow
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              A closed loop from syllabus ingestion to accreditation evidence.
            </p>
          </Reveal>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 perspective-distant">
            <div
              className="pointer-events-none absolute left-0 right-0 top-9 hidden md:block h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
              aria-hidden="true"
            />
            {WORKFLOW.map((w, index) => (
              <Reveal key={w.step} delay={index * 90}>
                <Tilt3DCard maxTilt={7} className="h-full">
                  <div className="saas-card relative h-full p-5 preserve-3d overflow-hidden">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${w.accent} opacity-80`}
                    />
                    <div className={`relative z-10 mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${w.accent} text-sm font-extrabold text-white shadow-glow-indigo ring-1 ring-white/25`}>
                      {w.step}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{w.desc}</p>
                  </div>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CTA                                                                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-cta-gradient px-6 py-12 sm:px-12 sm:py-16 text-center shadow-elevated">
              <div className="pointer-events-none absolute inset-0 bg-3d-grid opacity-25" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-400/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-cyan-400/25 blur-3xl" />
              <div className="pointer-events-none absolute left-1/3 top-0 h-40 w-40 rounded-full bg-fuchsia-400/20 blur-3xl" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-indigo-50 backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ready for your department
                </span>
                <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl sm:text-[2.5rem] font-extrabold tracking-tight text-white leading-tight">
                  Bring outcome intelligence to your department.
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-indigo-100/85">
                  Connect syllabi, assessments, attainment analytics, and accreditation evidence in one
                  governed academic workspace.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/auth/login"
                    className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#101B35] shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    Open the Platform
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                  >
                    See the workflow
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FAQ                                                                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <span className="eyebrow">Answers</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={item.q} delay={idx * 60}>
                  <div className={`saas-card overflow-hidden transition-shadow ${isOpen ? 'shadow-card' : ''}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">{item.q}</span>
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 rotate-180' : 'bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400'}`}>
                        <ChevronDown className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
