import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Users,
  ClipboardList,
  PenSquare,
  Target,
  AlertTriangle,
  Sparkles,
  FileSearch,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { instructorService } from '@/services/instructor/instructorService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { WelcomeOrbitBanner } from '@/components/visuals/WelcomeOrbitBanner';

export function InstructorDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartTheme = useChartTheme();

  useEffect(() => {
    instructorService.getDashboardOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;

  const { kpis, courses, cloSummary, recentActivities } = data;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Instructor Workspace"
        subtitle="Manage assigned courses, Bloom-aligned blueprints, marks entry, and AI teaching tools"
        breadcrumbs={[{ label: 'Instructor' }, { label: 'Dashboard' }]}
        actions={
          <>
            <Link to="/instructor/syllabus-parser" className="saas-btn-secondary">
              <FileSearch className="h-4 w-4" />
              NLP Syllabus Parser
            </Link>
            <Link to="/instructor/marks-entry" className="saas-btn-primary">
              <PenSquare className="h-4 w-4" />
              Enter Marks
            </Link>
          </>
        }
      />

      <WelcomeOrbitBanner
        eyebrow="Teaching & Outcome Workspace"
        title="Plan assessments, capture evidence, and improve CLO attainment."
        description="Use blueprints, marks, and AI teaching tools to keep every assessment aligned with measurable outcomes."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Assigned Courses" value={kpis.assignedCourses} subtitle="Fall 2026" icon={BookOpen} accent="indigo" />
        <StatCard title="Enrolled Students" value={kpis.enrolledStudents} subtitle="Across active sections" icon={Users} accent="blue" />
        <StatCard title="Active Assessments" value={kpis.activeAssessments} subtitle="Blueprints & Exams" icon={ClipboardList} accent="navy" />
        <StatCard title="Pending Marks" value={kpis.pendingMarks} subtitle="Draft entries remaining" icon={PenSquare} accent="amber" />
        <StatCard title="Average Attainment" value={`${kpis.avgAttainment}%`} trend="+3.1%" trendUp subtitle="Target >= 65%" icon={Target} accent="emerald" />
        <StatCard title="Weak CLOs" value={kpis.weakClos} subtitle="CS-601 CLO-3 (64.2%)" icon={AlertTriangle} accent="amber" />
        <StatCard title="At-Risk Students" value={kpis.atRiskStudents} subtitle="cohort watch" icon={AlertTriangle} accent="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          className="lg:col-span-2"
          title="CS-601 CLO Attainment vs Target"
          subtitle="Course Learning Outcome progress across Fall 2026 assessments"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cloSummary} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="code" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Legend />
              <Bar dataKey="attainment" name="Attainment (%)" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              <Bar dataKey="target" name="KPI Target (%)" fill="#C4B5FD" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="saas-card p-5 flex flex-col justify-between space-y-4 bg-gradient-to-b from-white to-violet-50/30 dark:from-transparent dark:to-violet-500/[0.04]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white flex items-center justify-center shadow-sm shadow-violet-500/25"><Sparkles className="h-4 w-4" /></span>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">AI Teaching Studio</h3>
            </div>
            <div className="space-y-2.5">
              <Link to="/instructor/ai-question-generator" className="saas-btn-secondary w-full justify-between">
                <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-violet-500" /> AI Question Generator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/instructor/ai-rubric-generator" className="saas-btn-secondary w-full justify-between">
                <span className="inline-flex items-center gap-2"><ClipboardList className="h-4 w-4 text-cyan-500" /> AI Rubric Generator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/instructor/assistant" className="saas-btn-secondary w-full justify-between">
                <span className="inline-flex items-center gap-2"><Bot className="h-4 w-4 text-emerald-500" /> Smart OBE Assistant</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-white/10">
            <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-2">Recent Activity</h4>
            <ul className="space-y-2">
              {recentActivities.map((a) => (
                <li key={a.id} className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-slate-800 dark:text-slate-200">{a.text}</span> <span className="text-slate-400">·</span> {a.time}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map((c) => (
          <div key={c.id} className="saas-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-violet-600 dark:text-violet-400">{c.code}</span>
                <StatusBadge label={`${c.enrolledCount} Students`} variant="info" showIcon={false} />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{c.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                CLO Avg: {c.cloAttainment}% · Syllabus Progress: {c.progress}%
              </p>
            </div>
            <Link to={`/instructor/courses/${c.id}`} className="saas-btn-secondary shrink-0">
              Open Course
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
