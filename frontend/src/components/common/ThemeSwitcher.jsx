import React, { useEffect, useRef, useState } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { THEME_MODES } from '@/constants';
import { cn } from '@/utils/helpers';

export function ThemeSwitcher({ variant = 'dropdown' }) {
  const { theme, isDark, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const options = [
    { id: THEME_MODES.LIGHT, label: 'Light Mode', icon: Sun },
    { id: THEME_MODES.DARK, label: 'Dark Mode', icon: Moon },
    { id: THEME_MODES.SYSTEM, label: 'System Default', icon: Monitor },
  ];

  if (variant === 'segmented') {
    return (
      <div
        role="radiogroup"
        aria-label="Theme preference"
        className="inline-flex items-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] p-1 gap-1 backdrop-blur-md"
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(opt.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
                active
                  ? 'bg-white dark:bg-[#1b2c4f] text-violet-700 dark:text-violet-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle color theme"
        aria-expanded={open}
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:border-violet-300 dark:hover:border-violet-400/40 hover:bg-violet-50/70 dark:hover:bg-violet-500/10 transition-all shadow-soft"
      >
        {isDark ? <Moon className="h-4 w-4 text-indigo-400" /> : <Sun className="h-4 w-4 text-amber-500" />}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-44 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#111d33]/95 backdrop-blur-xl p-1.5 shadow-elevated z-50 animate-chat-in"
        >
          {options.map((opt) => {
            const Icon = opt.icon;
            const active = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setTheme(opt.id);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors',
                  active
                    ? 'bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" />
                  {opt.label}
                </span>
                {active && <Check className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
