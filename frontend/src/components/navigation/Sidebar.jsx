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
  FileSearch,
  ClipboardList,
  PenSquare,
  Table2,
  Sparkles,
  Bot,
  Radar,
  BrainCircuit,
  Compass,
  Award,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useAuth } from '@/context/AuthContext';
import { ROLES, ROLE_HOME_ROUTES, ROLE_LABELS, getRoleAccent } from '@/constants';
import { cn } from '@/utils/helpers';

const MENU_BY_ROLE = {
  [ROLES.ADMIN]: [
    {
      group: 'Overview',
      items: [
        { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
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
        { label: 'Users', to: '/admin/users', icon: Users },
      ],
    },
    {
      group: 'NCEAC & Governance',
      items: [
        { label: 'Accreditation & Reports', to: '/admin/accreditation-reports', icon: ShieldCheck },
      ],
    },
  ],
  [ROLES.INSTRUCTOR]: [
    {
      group: 'Overview',
      items: [
        { label: 'Dashboard', to: '/instructor/dashboard', icon: LayoutDashboard },
        { label: 'My Courses', to: '/instructor/courses', icon: BookOpen },
      ],
    },
    {
      group: 'OBE & Assessments',
      items: [
        { label: 'Syllabus Parser', to: '/instructor/syllabus-parser', icon: FileSearch },
        { label: 'Course CLOs', to: '/instructor/clos', icon: Target },
        { label: 'Assessment Blueprint', to: '/instructor/blueprints', icon: ClipboardList },
        { label: 'Assessments', to: '/instructor/assessments', icon: FileText },
        { label: 'Marks Entry', to: '/instructor/marks-entry', icon: PenSquare },
        { label: 'Gradebook', to: '/instructor/gradebook', icon: Table2 },
      ],
    },
    {
      group: 'Analytics & Cohorts',
      items: [
        { label: 'Course Analytics & Students', to: '/instructor/analytics', icon: BarChart3 },
      ],
    },
    {
      group: 'AI Teaching Studio',
      items: [
        { label: 'Question Generator', to: '/instructor/ai-question-generator', icon: Sparkles },
        { label: 'AI Assistant', to: '/instructor/assistant', icon: Bot },
      ],
    },
  ],
  [ROLES.STUDENT]: [
    {
      group: 'Overview',
      items: [
        { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
        { label: 'My Courses', to: '/student/courses', icon: BookOpen },
        { label: 'My Attainment', to: '/student/attainment', icon: Target },
        { label: 'Competency Radar', to: '/student/competency-radar', icon: Radar },
      ],
    },
    {
      group: 'Progress & AI',
      items: [
        { label: 'Assessments & Grades', to: '/student/assessments', icon: ClipboardList },
        { label: 'Predictive Analytics', to: '/student/predictions', icon: BrainCircuit },
        { label: 'AI Study Plan', to: '/student/study-plan', icon: Compass },
        { label: 'AI Tutor', to: '/student/ai-tutor', icon: Bot },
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
  const accent = getRoleAccent(role);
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
          className={`hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] ${accent.textHover} transition-colors`}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className={`lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] ${accent.textHover}`}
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
                  className={`w-full flex items-center justify-between px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500 ${accent.textHover} transition-colors`}
                >
                  <span>{grp.group}</span>
                  <ChevronDown className={cn('h-3 w-3 transition-transform', isClosed && '-rotate-90')} />
                </button>
              )}

              {!isClosed && (
                <div className="space-y-1">
                  {grp.items.map((item) => {
                    const Icon = item.icon;
                    const active =
                      location.pathname === item.to ||
                      (item.to !== '/' && location.pathname.startsWith(`${item.to}/`));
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
                            ? `bg-gradient-to-r ${accent.gradient} text-white shadow-lg ${accent.shadow} ring-1 ring-white/10`
                            : `text-slate-600 dark:text-slate-300 hover:bg-gradient-to-r ${accent.hoverSoft} hover:text-slate-900 dark:hover:text-white hover:translate-x-0.5`
                        )}
                      >
                        {active && !collapsed && (
                          <span aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-white/80" />
                        )}
                        <Icon className={cn('h-4 w-4 shrink-0 transition-colors', active ? 'text-white' : `text-slate-400 ${accent.iconHover}`)} />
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
          <div className={`relative overflow-hidden rounded-2xl border ${accent.border} bg-gradient-to-br ${accent.gradientSoft} p-3`}>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${accent.text}`}>
                Workspace
              </p>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Object.values(ROLES).map((r) => {
                const ra = getRoleAccent(r);
                const isActive = role === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRoleSwitch(r)}
                    className={cn(
                      'rounded-lg py-1.5 text-[10px] font-bold transition-all',
                      isActive
                        ? `bg-gradient-to-r ${ra.gradient} text-white shadow-md ${ra.shadow}`
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                    )}
                  >
                    {r === ROLES.ADMIN ? 'Admin' : r === ROLES.INSTRUCTOR ? 'Faculty' : 'Student'}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={`Role: ${ROLE_LABELS[role]} (Expand to switch)`}
            className={`w-full flex justify-center rounded-xl py-2 text-xs font-extrabold bg-gradient-to-br ${accent.gradient} text-white shadow-md ${accent.shadow}`}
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
