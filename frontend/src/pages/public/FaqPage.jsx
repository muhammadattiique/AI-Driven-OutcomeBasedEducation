import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle, ArrowRight, MessageSquare } from 'lucide-react';
import { Reveal } from '@/components/visuals/Reveal';

const ITEMS = [
  {
    q: 'What is Outcome-Based Education (OBE) in the context of NCEAC?',
    a: 'OBE structures curricula around clearly defined Program Learning Outcomes (PLOs) and Course Learning Outcomes (CLOs). Every assessment question measures specific CLOs, enabling quantitative attainment evaluation and Continuous Quality Improvement (CQI).',
  },
  {
    q: 'How does the platform connect to live Spring Boot and FastAPI backends?',
    a: 'Set VITE_USE_MOCK_DATA=false in your .env file and configure VITE_API_BASE_URL (Spring Boot) and VITE_AI_API_BASE_URL (Python FastAPI). All UI components invoke centralized service wrappers, so no screen rewrites are required.',
  },
  {
    q: 'Does the platform support Light, Dark, and System Default themes?',
    a: 'Yes. ThemeContext persists your selection in localStorage, syncs with OS color scheme preferences when System Default is active, and applies anti-flash initialization in index.html.',
  },
  {
    q: 'What does the CS-601 dataset represent?',
    a: 'CS-601 (Advanced Software Engineering) and related UIIT records are representative academic datasets that demonstrate real OBE workflows across the Admin, Instructor, and Student portals.',
  },
];

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 bg-3d-grid opacity-50" />
        <div className="absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl animate-aurora" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="text-center mb-10">
          <span className="eyebrow">
            <HelpCircle className="h-3.5 w-3.5" />
            Knowledge Base
          </span>
          <h1 className="mt-5 text-balance text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked <span className="text-gradient-brand">Questions</span>
          </h1>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Answers about OBE workflows, AI capabilities, and backend integration readiness.
          </p>
        </Reveal>

        <div className="space-y-3">
          {ITEMS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <Reveal key={item.q} delay={idx * 55}>
                <div className={`saas-card overflow-hidden transition-shadow ${open ? 'shadow-card' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? -1 : idx)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{item.q}</span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        open
                          ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 rotate-180'
                          : 'bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400'
                      }`}
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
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

        <Reveal delay={120}>
          <div className="mt-10 relative overflow-hidden rounded-3xl border border-violet-200/60 dark:border-violet-400/20 bg-gradient-to-r from-violet-50 via-white to-cyan-50 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/[0.08] p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md">
                <MessageSquare className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">Still have a question?</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Our project team can walk you through the platform.</p>
              </div>
            </div>
            <Link to="/contact" className="saas-btn-secondary shrink-0">
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
