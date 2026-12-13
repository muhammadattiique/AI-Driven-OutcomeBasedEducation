import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles, ShieldCheck, Mail } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import { APP_TAGLINE, UNIVERSITY_NAME } from '@/constants';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function PublicLayout() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-transparent">
      <header className="sticky top-0 z-40 border-b border-slate-200/60 dark:border-white/10 bg-white/75 dark:bg-[#060B18]/80 backdrop-blur-2xl supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <BrandLogo to="/" showTagline={false} />

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-1.5 py-1 backdrop-blur-md shadow-soft">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-violet-600/30'
                      : 'text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-white hover:bg-violet-50/80 dark:hover:bg-white/[0.06]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />
            <Link to="/auth/login" className="hidden sm:inline-flex saas-btn-secondary py-2 px-3.5">
              Sign In
            </Link>
            <Link to="/auth/login" className="hidden sm:inline-flex saas-btn-primary group py-2 px-4">
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenu((o) => !o)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Reading progress — subtle depth cue while scrolling the experience */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-transparent" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {mobileMenu && (
          <div className="md:hidden border-t border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#0a1324]/95 backdrop-blur-xl px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenu(false)}
                className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-white/[0.06]"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <Link to="/auth/login" onClick={() => setMobileMenu(false)} className="saas-btn-primary w-full">
                Sign In to Portal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="relative border-t border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-[#060B18]/85 backdrop-blur-xl overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-48 w-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-48 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo to="/" showTagline size="lg" />
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              {APP_TAGLINE} Purpose-built for {UNIVERSITY_NAME}.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 dark:border-emerald-400/25 bg-emerald-50/70 dark:bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              NCEAC & Washington Accord aligned
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/features" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">Features</Link></li>
              <li><Link to="/how-it-works" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">About the Project</Link></li>
              <li><Link to="/faq" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white mb-4">
              Workspace
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/auth/login" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">Portal Sign In</Link></li>
              <li><Link to="/contact" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">Help Center</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white mb-4">
              Academic Access
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/privacy" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors">Terms &amp; Conditions</Link></li>
              <li className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" />
                <span>obe-intelligence@uaar.edu.pk</span>
              </li>
            </ul>
            <Link to="/auth/login" className="saas-btn-primary mt-5 px-4 py-2 text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Open the Platform
            </Link>
          </div>
        </div>

        <div className="relative border-t border-slate-100/80 dark:border-white/[0.06] py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} OBE Intelligence · {UNIVERSITY_NAME}</span>
            <span>Transforming academic outcomes through intelligent analytics.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
