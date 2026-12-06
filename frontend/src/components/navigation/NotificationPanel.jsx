import React, { useEffect, useRef, useState } from 'react';
import { Bell, CheckCheck, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '@/context/NotificationContext';
import { cn, formatDate } from '@/utils/helpers';

export function NotificationPanel() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Notifications (${unreadCount} unread)`}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:border-violet-300 dark:hover:border-violet-400/40 transition-colors"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-1 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#111d33]/95 backdrop-blur-xl shadow-elevated z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-white/10">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{unreadCount} unread alerts</p>
            </div>
            <button
              type="button"
              onClick={markAllAsRead}
              className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1E2E4E]">
            {notifications.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                No notifications for this role.
              </p>
            ) : (
              notifications.slice(0, 5).map((n) => (
                <div
                  key={n.id}
                  onClick={() => {
                    markAsRead(n.id);
                    if (n.actionUrl) navigate(n.actionUrl);
                    setOpen(false);
                  }}
                  className={cn(
 'cursor-pointer px-4 py-3 transition-colors hover:bg-violet-50/50 dark:hover:bg-white/[0.04]',
                    !n.read && 'bg-violet-50/50 dark:bg-violet-500/5'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      {n.category}
                    </span>
                    <span className="text-[11px] text-slate-400">{formatDate(n.timestamp)}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                    {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shrink-0" />}
                    {n.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{n.message}</p>
                </div>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              navigate('/notifications');
              setOpen(false);
            }}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium text-violet-600 dark:text-violet-400 border-t border-slate-100 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] hover:bg-violet-50/60 dark:hover:bg-violet-500/10"
          >
            Open Notification Center
            <ExternalLink className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
}
