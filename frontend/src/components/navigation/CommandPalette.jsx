import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  BookOpen,
  Users,
  GraduationCap,
  Target,
  FileText,
  Compass,
  X,
  CornerDownLeft,
} from 'lucide-react';
import { COURSES, STUDENTS, FACULTY, CLOS, PLOS, SAR_REPORTS } from '@/mock/data/obeData';
import { useAuth } from '@/context/AuthContext';
import { ROLES } from '@/constants';
import { cn } from '@/utils/helpers';

export function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const role = user?.role || ROLES.ADMIN;

  const searchIndex = useMemo(() => {
    const pages = [
      ...(role === ROLES.ADMIN
        ? [
            { id: 'pg-adm-1', type: 'Page', title: 'Admin Dashboard', subtitle: 'Institutional OBE overview', to: '/admin/dashboard' },
            { id: 'pg-adm-2', type: 'Page', title: 'NCEAC Accreditation', subtitle: 'Criteria compliance & readiness', to: '/admin/accreditation' },
            { id: 'pg-adm-3', type: 'Page', title: 'CLO / PLO Mapping Matrix', subtitle: 'Interactive outcome mapping', to: '/admin/mappings' },
            { id: 'pg-adm-4', type: 'Page', title: 'CQI Documentation', subtitle: 'Continuous quality improvement plans', to: '/admin/cqi' },
          ]
        : []),
      ...(role === ROLES.INSTRUCTOR
        ? [
            { id: 'pg-ins-1', type: 'Page', title: 'Instructor Dashboard', subtitle: 'Faculty course summary', to: '/instructor/dashboard' },
            { id: 'pg-ins-2', type: 'Page', title: 'NLP Syllabus Parser', subtitle: 'Extract CLOs & Bloom taxonomy', to: '/instructor/syllabus-parser' },
            { id: 'pg-ins-3', type: 'Page', title: 'Marks Entry Sheet', subtitle: 'Spreadsheet-style question marks', to: '/instructor/marks-entry' },
            { id: 'pg-ins-4', type: 'Page', title: 'AI Question Generator', subtitle: 'Bloom-aligned exam items', to: '/instructor/ai-question-generator' },
            { id: 'pg-ins-5', type: 'Page', title: 'Smart OBE Assistant', subtitle: 'RAG Academic Chatbot', to: '/instructor/assistant' },
          ]
        : []),
      ...(role === ROLES.STUDENT
        ? [
            { id: 'pg-stu-1', type: 'Page', title: 'Student Dashboard', subtitle: 'Personal OBE performance', to: '/student/dashboard' },
            { id: 'pg-stu-2', type: 'Page', title: 'Competency Radar', subtitle: 'PLO radar visualization', to: '/student/competency-radar' },
            { id: 'pg-stu-3', type: 'Page', title: 'Predictive Analytics', subtitle: 'Academic risk forecast', to: '/student/predictions' },
            { id: 'pg-stu-4', type: 'Page', title: 'Student AI Tutor', subtitle: 'Interactive remedial tutoring', to: '/student/ai-tutor' },
          ]
        : []),
      { id: 'pg-shr-1', type: 'Page', title: 'Appearance & Theme Settings', subtitle: 'Light, Dark & System mode', to: '/settings/appearance' },
      { id: 'pg-shr-2', type: 'Page', title: 'Notifications Center', subtitle: 'Alerts and academic updates', to: '/notifications' },
    ];

    const courseItems = COURSES.map((c) => ({
      id: c.id,
      type: 'Course',
      title: `${c.code} — ${c.title}`,
      subtitle: `${c.programCode} • ${c.instructorName}`,
      to: role === ROLES.INSTRUCTOR ? `/instructor/courses/${c.id}` : role === ROLES.STUDENT ? '/student/courses' : '/admin/courses',
    }));

    const studentItems = STUDENTS.map((s) => ({
      id: s.id,
      type: 'Student',
      title: `${s.name} (${s.regNo})`,
      subtitle: `${s.program} • ${s.riskLevel}`,
      to: role === ROLES.INSTRUCTOR ? '/instructor/students' : role === ROLES.ADMIN ? '/admin/students' : '/student/profile',
    }));

    const facultyItems = FACULTY.map((f) => ({
      id: f.id,
      type: 'Faculty',
      title: f.name,
      subtitle: `${f.designation} • ${f.department}`,
      to: '/admin/faculty',
    }));

    const cloItems = CLOS.map((c) => ({
      id: c.id,
      type: 'CLO',
      title: `${c.courseCode} ${c.code} (${c.bloomLevel})`,
      subtitle: c.description,
      to: role === ROLES.INSTRUCTOR ? '/instructor/clos' : role === ROLES.STUDENT ? '/student/clo-attainment' : '/admin/clos',
    }));

    const ploItems = PLOS.map((p) => ({
      id: p.id,
      type: 'PLO',
      title: `${p.code}: ${p.title}`,
      subtitle: `Attainment: ${p.attainment}% (Target ${p.target}%)`,
      to: role === ROLES.STUDENT ? '/student/plo-attainment' : '/admin/plos',
    }));

    const reportItems = SAR_REPORTS.map((r) => ({
      id: r.id,
      type: 'Report',
      title: r.title,
      subtitle: `${r.cycle} • ${r.status}`,
      to: '/admin/sar-reports',
    }));

    return [...pages, ...courseItems, ...studentItems, ...facultyItems, ...cloItems, ...ploItems, ...reportItems];
  }, [role]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex
      .filter((item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.type.toLowerCase().includes(q))
      .slice(0, 12);
  }, [query, searchIndex]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex].to);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, selectedIndex, navigate, onClose]);

  if (!open) return null;

  const iconByType = {
    Page: Compass,
    Course: BookOpen,
    Student: GraduationCap,
    Faculty: Users,
    CLO: Target,
    PLO: Target,
    Report: FileText,
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4 bg-slate-950/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#111d33]/96 backdrop-blur-xl shadow-elevated overflow-hidden ring-1 ring-violet-500/10">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-white/10 bg-gradient-to-r from-violet-50/70 via-white to-cyan-50/50 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-violet-500/30">
            <Search className="h-4 w-4" />
          </div>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students, courses, faculty, CLOs, PLOs, reports, or pages..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1B2C4F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No matching records</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Try searching for &ldquo;CS-601&rdquo;, &ldquo;Hamza&rdquo;, &ldquo;CLO-3&rdquo;, &ldquo;PLO-4&rdquo;, or &ldquo;NCEAC&rdquo;.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = iconByType[item.type] || Compass;
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    navigate(item.to);
                    onClose();
                  }}
                  className={cn(
 'w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-all',
                    active
                      ? 'bg-violet-50 dark:bg-violet-500/15 text-violet-800 dark:text-violet-100 ring-1 ring-violet-200/70 dark:ring-violet-400/20'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={cn('h-8 w-8 rounded-lg flex items-center justify-center shrink-0', active ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-white/[0.06] text-violet-600 dark:text-violet-300')}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={cn('rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider', active ? 'bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-200' : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400')}>
                      {item.type}
                    </span>
                    {active && <CornerDownLeft className="h-3.5 w-3.5 text-violet-500" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 border-t border-slate-100 dark:border-[#1E2E4E] bg-slate-50/70 dark:bg-[#0E172B] text-[11px] text-slate-500 dark:text-slate-400">
          <span>Use arrow keys to navigate, Enter to open</span>
          <span className="inline-flex items-center gap-1"><kbd className="rounded border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-1 py-0.5 text-[10px] font-semibold">Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}
