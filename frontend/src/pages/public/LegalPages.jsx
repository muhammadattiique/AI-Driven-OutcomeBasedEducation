import React from 'react';
import { ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { UNIVERSITY_NAME } from '@/constants';

function LegalShell({ eyebrow, title, meta, icon: Icon = FileText, children }) {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-3d-grid opacity-45" />
        <div className="absolute -top-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-violet-500/12 blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <span className="eyebrow">
          <Icon className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
        <h1 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{meta}</p>

        <div className="saas-card mt-8 p-6 sm:p-9 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {children}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-violet-200/60 dark:border-violet-400/20 bg-gradient-to-r from-violet-50/80 to-cyan-50/50 dark:from-violet-500/10 dark:to-cyan-500/[0.05] px-5 py-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Questions about this policy? Reach the project team.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:gap-2.5 transition-all">
            Contact us
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function LegalSection({ index, title, children }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white shadow-md ring-1 ring-white/20">
        {index}
      </span>
      <div>
        <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">{title}</h2>
        <p className="mt-1.5">{children}</p>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Privacy Policy"
      meta={`Effective Date: December 2026 · OBE Intelligence (${UNIVERSITY_NAME})`}
      icon={ShieldCheck}
    >
      <LegalSection index="01" title="Scope & Local Storage">
        This web application operates as a frontend workspace with simulated OBE datasets. Preferences such as
        theme choice and customized dashboard layouts are stored strictly in your browser&apos;s
        <code className="mx-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">localStorage</code>.
      </LegalSection>
      <LegalSection index="02" title="Academic & Assessment Records">
        When integrated with the institutional Spring Boot and FastAPI backends, student registration numbers,
        assessment marks, and CLO/PLO attainment analytics are governed by university data governance policies
        and role-based access controls.
      </LegalSection>
      <LegalSection index="03" title="AI Processing Disclosure">
        AI syllabus parsing, rubric generation, and RAG chatbot interactions are clearly labeled. No real
        student PII is transmitted to external services in the frontend workspace.
      </LegalSection>
      <LegalSection index="04" title="Contact & Changes">
        Material changes to this policy will be published on this page. For questions, contact the project team
        through the official university channel.
      </LegalSection>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Terms & Conditions"
      meta={`OBE Intelligence Academic Platform · ${UNIVERSITY_NAME}`}
      icon={FileText}
    >
      <LegalSection index="01" title="Permitted Use">
        OBE Intelligence is designed for academic outcome management, accreditation readiness, and learning
        analytics within authorized university portals.
      </LegalSection>
      <LegalSection index="02" title="Human-in-the-Loop Verification">
        AI-generated CLOs, Bloom&apos;s Taxonomy classifications, exam questions, rubrics, and risk predictions
        are advisory aids. Faculty and Heads of Department retain final academic authority over published grades
        and NCEAC submissions.
      </LegalSection>
      <LegalSection index="03" title="Security & Access">
        Access is limited to authorised university accounts. Authentication and session controls are enforced
        by the institutional security service, and every portal respects role-based permissions.
      </LegalSection>
      <LegalSection index="04" title="Platform Availability">
        The workspace is operated for academic outcome management and accreditation readiness. Features and
        records are maintained continuously as the platform evolves.
      </LegalSection>
    </LegalShell>
  );
}
