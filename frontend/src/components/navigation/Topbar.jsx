import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  User,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';
import { ThemeSwitcher } from '@/components/common/ThemeSwitcher';
import { NotificationPanel } from '@/components/navigation/NotificationPanel';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { ROLE_LABELS, THEME_MODES } from '@/constants';
import { getInitials } from '@/utils/helpers';

export function Topbar({ onOpenMobileMenu, onOpenCommandPalette }) {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const segments = location.pathname.split('/').filter(Boolean);

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-[#070D1C]/75 backdrop-blur-2xl px-4 sm:px-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-[#24365A] text-slate-600 dark:text-slate-300"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
          {segments.map((seg, i) => (
            <React.Fragment key={`${seg}-${i}`}>
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />}
              <span
                className={
                  i === segments.length - 1
                    ? 'font-semibold text-slate-800 dark:text-slate-100 capitalize'
                    : 'capitalize'
                }
              >
                {seg.replace(/-/g, ' ')}
              </span>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="group inline-flex items-center gap-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-3 py-2 text-xs text-slate-500 dark:text-slate-400 hover:border-violet-300 dark:hover:border-violet-400/40 hover:bg-violet-50/70 dark:hover:bg-violet-500/10 hover:shadow-sm transition-all"
        >
          <Search className="h-3.5 w-3.5 text-violet-500/70 group-hover:text-violet-600 transition-colors" />
          <span className="hidden md:inline">Search courses, people, outcomes...</span>
          <kbd className="hidden sm:inline-flex items-center rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0A1224] px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            Ctrl K
          </kbd>
        </button>

        <ThemeSwitcher />
        <NotificationPanel />

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="User profile menu"
            className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] pl-1.5 pr-2.5 py-1 hover:border-violet-300 dark:hover:border-violet-400/40 transition-all"
          >
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 text-white text-xs font-bold flex items-center justify-center shadow-md shadow-violet-600/30">
              {getInitials(user?.name)}
            </div>
            <div className="hidden md:block text-left leading-tight">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 max-w-[130px] truncate">
                {user?.name || 'Guest'}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {ROLE_LABELS[user?.role] || 'Visitor'}
              </p>
            </div>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#111d33]/95 backdrop-blur-xl shadow-elevated p-2 z-50">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-white/10 mb-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
              </div>

              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-200 transition-colors"
              >
                <User className="h-3.5 w-3.5" />
                My Profile
              </Link>
              <Link
                to="/settings/appearance"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-200 transition-colors"
              >
                <Settings className="h-3.5 w-3.5" />
                Settings & Preferences
              </Link>
              <Link
                to="/help"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-200 transition-colors"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Help Center
              </Link>

              <div className="my-1.5 border-t border-slate-100 dark:border-white/10 pt-1.5 px-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Theme</p>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { id: THEME_MODES.LIGHT, label: 'Light', icon: Sun },
                    { id: THEME_MODES.DARK, label: 'Dark', icon: Moon },
                    { id: THEME_MODES.SYSTEM, label: 'Auto', icon: Monitor },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTheme(opt.id)}
                        className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                          theme === opt.id
                            ? 'bg-violet-50 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 ring-1 ring-violet-200 dark:ring-violet-400/20'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                  navigate('/auth/login');
                }}
                className="w-full mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
