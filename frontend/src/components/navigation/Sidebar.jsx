import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  GraduationCap,
  BookOpen,
  Target,
  Network,
  Users,
  CalendarDays,
  BarChart3,
  AlertTriangle,
  ShieldCheck,
  FileText,
  RefreshCw,
  Bell,
  History,
  Settings,
  FileSearch,
  ClipboardList,
  PenSquare,
  Table2,
  Sparkles,
  Bot,
  Radar,
  BrainCircuit,
  Compass,
  BookMarked,
  UserCircle,
  Award,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useAuth } from '@/context/AuthContext';
import { ROLES, ROLE_HOME_ROUTES, ROLE_LABELS } from '@/constants';
import { cn } from '@/utils/helpers';

const MENU_BY_ROLE = {
  [ROLES.ADMIN]: [
    {
      group: 'Overview',
      items: [
        { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
        { label: 'Attainment Analytics', to: '/admin/analytics', icon: BarChart3 },
        { label: 'At-Risk Students', to: '/admin/at-risk-students', icon: AlertTriangle },
      ],
    },
    {
      group: 'Academic Structure',
      items: [
        { label: 'Departments', to: '/admin/departments', icon: Building2 },
        { label: 'Programs', to: '/admin/programs', icon: GraduationCap },
        { label: 'Courses', to: '/admin/courses', icon: BookOpen },
        { label: 'Semesters', to: '/admin/semesters', icon: CalendarDays },
      ],
    },
    {
      group: 'OBE Framework',
      items: [
        { label: 'CLO Management', to: '/admin/clos', icon: Target },
        { label: 'PLO Management', to: '/admin/plos', icon: Award },
        { label: 'CLO/PLO Mapping', to: '/admin/mappings', icon: Network },
        { label: 'Faculty', to: '/admin/faculty', icon: Users },
        { label: 'Students', to: '/admin/students', icon: GraduationCap },
      ],
    },
    {
      group: 'NCEAC & Governance',
      items: [
        { label: 'NCEAC Accreditation', to: '/admin/accreditation', icon: ShieldCheck },
        { label: 'SAR Reports', to: '/admin/sar-reports', icon: FileText },
        { label: 'CQI Documentation', to: '/admin/cqi', icon: RefreshCw },
      ],
    },
    {
      group: 'System',
      items: [
        { label: 'Notifications', to: '/admin/notifications', icon: Bell },
        { label: 'Settings', to: '/admin/settings', icon: Settings },
      ],
    },
  ],
  [ROLES.INSTRUCTOR]: [
    {
      group: 'Overview',
      items: [
        { label: 'Dashboard', to: '/instructor/dashboard', icon: LayoutDashboard },
        { label: 'My Courses', to: '/instructor/courses', icon: BookOpen },
        { label: 'Course Details', to: '/instructor/courses/CRS-601', icon: BookMarked },
      ],
    },
    {
      group: 'OBE & Assessments',
      items: [
        { label: 'Syllabus Parser', to: '/instructor/syllabus-parser', icon: FileSearch },
        { label: 'CLO Management', to: '/instructor/clos', icon: Target },
        { label: 'Assessment Blueprint', to: '/instructor/blueprints', icon: ClipboardList },
        { label: 'Assessments', to: '/instructor/assessments', icon: FileText },
        { label: 'Marks Entry', to: '/instructor/marks-entry', icon: PenSquare },
        { label: 'Gradebook', to: '/instructor/gradebook', icon: Table2 },
      ],
    },
    {
      group: 'Analytics & Cohorts',
      items: [
        { label: 'CLO / PLO Analytics', to: '/instructor/analytics', icon: BarChart3 },
        { label: 'Student Performance', to: '/instructor/students', icon: Users },
        { label: 'At-Risk Students', to: '/instructor/at-risk', icon: AlertTriangle },
      ],
    },
    {
      group: 'AI Teaching Studio',
      items: [
        { label: 'Question Generator', to: '/instructor/ai-question-generator', icon: Sparkles },
        { label: 'Rubric Generator', to: '/instructor/ai-rubric-generator', icon: ClipboardList },
        { label: 'AI Assistant', to: '/instructor/assistant', icon: Bot },
      ],
    },
    {
      group: 'Reports & Settings',
      items: [
        { label: 'Reports', to: '/instructor/reports', icon: FileText },
        { label: 'Notifications', to: '/notifications', icon: Bell },
        { label: 'Settings', to: '/instructor/settings', icon: Settings },
      ],
    },
  ],
  [ROLES.STUDENT]: [
    {
      group: 'Overview',
      items: [
        { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
        { label: 'My Courses', to: '/student/courses', icon: BookOpen },
        { label: 'Academic Performance', to: '/student/performance', icon: BarChart3 },
      ],
    },
    {
      group: 'Outcome Mastery',
      items: [
        { label: 'CLO Attainment', to: '/student/clo-attainment', icon: Target },
        { label: 'PLO Attainment', to: '/student/plo-attainment', icon: Award },
        { label: 'Competency Radar', to: '/student/competency-radar', icon: Radar },
        { label: 'Assessments', to: '/student/assessments', icon: ClipboardList },
        { label: 'Grades', to: '/student/grades', icon: Table2 },
      ],
    },
    {
      group: 'AI Intelligence',
      items: [
        { label: 'Predictive Analytics', to: '/student/predictions', icon: BrainCircuit },
        { label: 'Recommendations', to: '/student/recommendations', icon: Sparkles },
        { label: 'Remedial Learning', to: '/student/remedial-learning', icon: Compass },
        { label: 'AI Tutor', to: '/student/ai-tutor', icon: Bot },
      ],
    },
    {
      group: 'Account',
      items: [
        { label: 'Learning History', to: '/student/history', icon: History },
        { label: 'Notifications', to: '/student/notifications', icon: Bell },
        { label: 'Profile', to: '/student/profile', icon: UserCircle },
        { label: 'Settings', to: '/student/settings', icon: Settings },
      ],
    },
  ],
};

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  const { user, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const role = user?.role || ROLES.ADMIN;
  const groups = MENU_BY_ROLE[role] || MENU_BY_ROLE[ROLES.ADMIN];
  const [closedGroups, setClosedGroups] = useState({});

  const toggleGroup = (name) => {
    setClosedGroups((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleRoleSwitch = async (nextRole) => {
    await switchRole(nextRole);
    navigate(ROLE_HOME_ROUTES[nextRole]);
    onCloseMobile?.();
  };

  const sidebarBody = (
    <div className="flex h-full flex-col bg-white/85 dark:bg-[#0A1224]/95 backdrop-blur-2xl border-r border-slate-200/70 dark:border-white/10">
      <div className={cn('flex items-center h-16 px-4 border-b border-slate-100 dark:border-white/10', collapsed ? 'justify-center' : 'justify-between')}>
        <BrandLogo to={ROLE_HOME_ROUTES[role]} collapsed={collapsed} />
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-violet-50 dark:hover:bg-violet-500/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Portal navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((grp) => {
          const isClosed = closedGroups[grp.group];
          return (
            <div key={grp.group}>
              {!collapsed && (
                <button
                  type="button"
                  onClick={() => toggleGroup(grp.group)}
                  className="w-full flex items-center justify-between px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                >
                  <span>{grp.group}</span>
                  <ChevronDown className={cn('h-3 w-3 transition-transform', isClosed && '-rotate-90')} />
                </button>
              )}

              {!isClosed && (
                <div className="space-y-1">
                  {grp.items.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.to;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        title={collapsed ? item.label : undefined}
                        onClick={() => onCloseMobile?.()}
                        className={cn(
 'group relative flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-semibold transition-all duration-200',
                          collapsed && 'justify-center px-2',
                          active
                            ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-violet-600/30'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-violet-50/80 dark:hover:bg-white/[0.05] hover:text-violet-700 dark:hover:text-white'
                        )}
                      >
                        {active && !collapsed && (
                          <span aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-white/80" />
                        )}
                        <Icon className={cn('h-4 w-4 shrink-0 transition-colors', active ? 'text-white' : 'text-slate-400 group-hover:text-violet-500 dark:group-hover:text-violet-300')} />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 dark:border-white/10 p-3">
        {!collapsed ? (
          <div className="relative overflow-hidden rounded-2xl border border-violet-200/70 dark:border-violet-400/20 bg-gradient-to-br from-violet-50 via-white to-cyan-50 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/10 p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">
                Workspace
              </p>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Object.values(ROLES).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleSwitch(r)}
                  className={cn(
 'rounded-lg py-1.5 text-[10px] font-bold transition-all',
                    role === r
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                  )}
                >
                  {r === ROLES.ADMIN ? 'Admin' : r === ROLES.INSTRUCTOR ? 'Faculty' : 'Student'}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={`Role: ${ROLE_LABELS[role]} (Expand to switch)`}
            className="w-full flex justify-center rounded-xl py-2 text-xs font-extrabold bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-600/30"
          >
            {role[0]}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
 'hidden lg:block shrink-0 transition-all duration-200 sticky top-0 h-screen z-30',
          collapsed ? 'w-[76px]' : 'w-64'
        )}
      >
        {sidebarBody}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{sidebarBody}</div>
        </div>
      )}
    </>
  );
}
