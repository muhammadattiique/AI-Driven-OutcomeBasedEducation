import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  TrendingUp,
  AlertTriangle,
  BookOpen,
  Bot,
  Radar,
  Calendar,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { studentService } from '@/services/student/studentService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { getAttainmentMeta, getRiskMeta } from '@/utils/helpers';
import { WelcomeOrbitBanner } from '@/components/visuals/WelcomeOrbitBanner';

export function StudentDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartTheme = useChartTheme();

  useEffect(() => {
    studentService.getDashboardOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;

  const { student, enrolledCourses, strongestPlo, weakestPlo, performanceHistory, upcomingAssessments, cloAttainment, recommendations } = data;
  const riskMeta = getRiskMeta(student.riskLevel);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${student.name}`}
        subtitle={`${student.regNo} · ${student.program} · Semester ${student.semester}`}
        breadcrumbs={[{ label: 'Student' }, { label: 'Dashboard' }]}
        actions={
          <>
            <Link to="/student/competency-radar" className="saas-btn-secondary">
              <Radar className="h-4 w-4" /> Competency Radar
            </Link>
            <Link to="/student/ai-tutor" className="saas-btn-primary">
              <Bot className="h-4 w-4" /> Ask AI Tutor
            </Link>
          </>
        }
      />

      <WelcomeOrbitBanner
        eyebrow="Your Learning Progress"
        title="See your competency clearly and focus where it matters most."
        description="Track CLO progress, review risk signals early, and use guided support to strengthen your outcomes."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Enrolled Courses" value={enrolledCourses.length} subtitle="Fall 2026" icon={BookOpen} accent="indigo" />
        <StatCard title="Overall CLO Avg" value={`${student.cloAvg}%`} trend="+2.4%" trendUp subtitle={`CGPA ${student.cgpa}`} icon={TrendingUp} accent="emerald" />
        <StatCard title={`Strongest: ${strongestPlo.code}`} value={`${strongestPlo.score}%`} subtitle={strongestPlo.title} icon={Award} accent="blue" />
        <StatCard title={`Focus Area: ${weakestPlo.code}`} value={`${weakestPlo.score}%`} subtitle={riskMeta.label} icon={AlertTriangle} accent="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Academic Performance Trend" subtitle="Term-by-term CLO attainment progression">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceHistory} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="stuPerf" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="term" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <YAxis domain={[50, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Area type="monotone" dataKey="cloAvg" name="CLO Avg (%)" stroke="#7C3AED" fill="url(#stuPerf)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="CS-601 CLO Attainment" subtitle="Your current outcome mastery vs 65% KPI target">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cloAttainment} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="code" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Bar dataKey="studentScore" name="Your Score (%)" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="saas-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="h-4 w-4 text-violet-500" /> Upcoming Assessments
            </h3>
            <Link to="/student/assessments" className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline">
              View All
            </Link>
          </div>
          {upcomingAssessments.map((a) => (
            <div key={a.id} className="rounded-xl border border-slate-100 dark:border-white/10 p-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{a.title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{a.courseCode} · Due {a.dueDate} · {a.weightage}% Weight</p>
              </div>
              <StatusBadge label={a.type} variant="info" showIcon={false} />
            </div>
          ))}
        </div>

        <div className="saas-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-500" /> AI Learning Recommendations
            </h3>
            <Link to="/student/remedial-learning" className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline">
              Remedial Path <ArrowRight className="inline h-3 w-3" />
            </Link>
          </div>
          {recommendations.slice(0, 2).map((rec) => {
            const meta = getAttainmentMeta(rec.progress);
            return (
              <div key={rec.id} className="rounded-xl border border-slate-100 dark:border-white/10 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-violet-600 dark:text-violet-400">{rec.clo}</span>
                  <StatusBadge label={rec.status} variant={meta.variant} />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{rec.resource}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
