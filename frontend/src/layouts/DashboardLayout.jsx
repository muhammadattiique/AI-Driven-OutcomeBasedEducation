import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '@/components/navigation/Sidebar';
import { Topbar } from '@/components/navigation/Topbar';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { useAuth } from '@/context/AuthContext';
import { getRoleAccent } from '@/constants';

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const accent = getRoleAccent(user?.role);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div data-role={user?.role || 'ADMIN'} className="relative min-h-screen flex overflow-x-hidden bg-[#faf9ff] dark:bg-transparent">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className={`absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full ${accent.pageGlowA} blur-3xl animate-aurora-drift`} />
        <div className={`absolute -right-32 top-8 h-[28rem] w-[28rem] rounded-full ${accent.pageGlowB} blur-3xl animate-aurora-drift`} style={{ animationDelay: '-6s' }} />
        <div className="absolute bottom-[-6rem] left-1/3 h-[26rem] w-[32rem] rounded-full bg-emerald-300/15 dark:bg-emerald-400/10 blur-3xl animate-aurora-drift" style={{ animationDelay: '-11s' }} />
        <div className="absolute top-1/3 right-1/4 h-[18rem] w-[18rem] rounded-full bg-amber-200/10 dark:bg-amber-500/10 blur-3xl animate-aurora-drift" style={{ animationDelay: '-14s' }} />
        <div className="absolute inset-0 bg-app-grid opacity-70 dark:opacity-50" />
      </div>

      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          onOpenMobileMenu={() => setMobileOpen(true)}
          onOpenCommandPalette={() => setCmdOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>

        <footer className="border-t border-slate-200/60 dark:border-white/10 bg-white/40 dark:bg-transparent backdrop-blur-sm px-6 py-4 text-xs text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>OBE Intelligence &middot; PMAS-Arid Agriculture University, Rawalpindi</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded-md border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">Ctrl</kbd>
            <kbd className="rounded-md border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">K</kbd>
            <span>for quick navigation</span>
          </span>
        </footer>
      </div>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </div>
  );
}
