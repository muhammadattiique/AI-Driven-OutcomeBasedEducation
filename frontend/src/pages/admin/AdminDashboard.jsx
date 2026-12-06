import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  Users,
  UserCheck,
  Target,
  Award,
  AlertTriangle,
  ShieldCheck,
  Plus,
  FileText,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton, ErrorState } from '@/components/ui/States';
import { WelcomeOrbitBanner } from '@/components/visuals/WelcomeOrbitBanner';

const DEFAULT_WIDGETS = [
  { id: 'kpis', label: 'Summary KPI Cards', visible: true },
  { id: 'deptPloCharts', label: 'Department & PLO Attainment Charts', visible: true },
  { id: 'trendRiskCharts', label: 'Semester Trends & Risk Distribution', visible: true },
  { id: 'activityTasks', label: 'Pending Tasks & Recent Activity', visible: true },
];

export function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const chartTheme = useChartTheme();
  const widgets = DEFAULT_WIDGETS;

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await adminService.getDashboardOverview();
      setData(res);
    } catch (e) {
      setError(e.message || 'Failed to load admin overview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const { kpis, departmentComparison, ploAttainment, riskDistribution, semesterTrends, recentActivity, pendingTasks } =
    data;

  const renderWidget = (w) => {
    if (!w.visible) return null;
    if (w.id === 'kpis') {
      return (
        <div key="kpis" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Programs" value={kpis.totalPrograms} subtitle="NCEAC & HEC aligned" icon={GraduationCap} accent="indigo" />
          <StatCard title="Total Courses" value={kpis.totalCourses} subtitle="Fall 2026 active" icon={BookOpen} accent="blue" />
          <StatCard title="Total Students" value={kpis.totalStudents.toLocaleString()} subtitle="UIIT cohort" icon={Users} accent="navy" />
          <StatCard title="Total Faculty" value={kpis.totalFaculty} subtitle="Active OBE instructors" icon={UserCheck} accent="emerald" />
          <StatCard title="Avg CLO Attainment" value={`${kpis.avgCloAttainment}%`} trend="+2.3%" trendUp subtitle="Target >= 65%" icon={Target} accent="emerald" />
          <StatCard title="Overall PLO Attainment" value={`${kpis.overallPloAttainment}%`} trend="+1.8%" trendUp subtitle="Program rollup" icon={Award} accent="indigo" />
          <StatCard title="At-Risk Students" value={kpis.atRiskStudents} trend="Flagged" trendUp={false} subtitle="Early warning cohort" icon={AlertTriangle} accent="red" />
          <StatCard title="Accreditation Progress" value={`${kpis.accreditationProgress}%`} subtitle="NCEAC SAR Readiness" icon={ShieldCheck} accent="amber" />
        </div>
      );
    }

    if (w.id === 'deptPloCharts') {
      return (
        <div key="deptPloCharts" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Department CLO vs PLO Comparison"
            subtitle="Average attainment percentages across UIIT departments"
            ariaDescription="Bar chart comparing CLO and PLO attainment percentages across four departments"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentComparison} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTheme.tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="clo" name="CLO Avg (%)" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                <Bar dataKey="plo" name="PLO Avg (%)" fill="#06B6D4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Program Learning Outcome (PLO) Attainment"
            subtitle="Current attainment vs 65% KPI benchmark"
            ariaDescription="Bar chart comparing PLO attainment against target threshold"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ploAttainment} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
                <XAxis dataKey="code" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTheme.tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="attainment" name="Attainment (%)" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Target (%)" fill="#C4B5FD" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      );
    }

    if (w.id === 'trendRiskCharts') {
      return (
        <div key="trendRiskCharts" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ChartCard
            className="lg:col-span-2"
            title="Semester-Wise Academic Outcome Trends"
            subtitle="Multi-semester CLO & PLO trajectory"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={semesterTrends} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="cloGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ploGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
                <XAxis dataKey="semester" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 90]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={chartTheme.tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="cloAvg" name="CLO Avg (%)" stroke="#7C3AED" fill="url(#cloGrad)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="ploAvg" name="PLO Avg (%)" stroke="#06B6D4" fill="url(#ploGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Student Risk Distribution" subtitle="Cohort classification">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={52} outerRadius={82} paddingAngle={4}>
                  {riskDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={chartTheme.tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      );
    }

    if (w.id === 'activityTasks') {
      return (
        <div key="activityTasks" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="saas-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Pending HOD Tasks & Deadlines</h3>
              <Link to="/admin/accreditation" className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline">
                View NCEAC
              </Link>
            </div>
            <div className="space-y-3">
              {pendingTasks.map((t) => (
                <div key={t.id} className="rounded-xl border border-slate-100 dark:border-white/10 p-3 bg-slate-50/60 dark:bg-[#0D162A]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <StatusBadge
                      label={t.priority}
                      variant={t.priority === 'High' ? 'danger' : t.priority === 'Medium' ? 'warning' : 'info'}
                    />
                    <span className="text-[11px] text-slate-400">Due {t.due}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{t.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="saas-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Faculty & System Activity</h3>
              <Link to="/admin/accreditation" className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline">
                NCEAC Workspace
              </Link>
            </div>
            <div className="space-y-3">
              {recentActivity.map((act) => (
                <div key={act.id} className="flex items-start justify-between gap-3 border-b last:border-b-0 border-slate-100 dark:border-white/10 pb-2.5 last:pb-0">
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">{act.actor}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{act.action}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 whitespace-nowrap">{act.timestamp.split(' ')[1]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="saas-card p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Quick Governance Actions</h3>
              <div className="space-y-2.5">
                <Link to="/admin/mappings" className="saas-btn-secondary w-full justify-start">
                  <Target className="h-4 w-4 text-indigo-500" />
                  Open CLO / PLO Matrix
                </Link>
                <Link to="/admin/sar-reports" className="saas-btn-secondary w-full justify-start">
                  <FileText className="h-4 w-4 text-blue-500" />
                  Generate NCEAC SAR Preview
                </Link>
                <Link to="/admin/cqi" className="saas-btn-secondary w-full justify-start">
                  <Plus className="h-4 w-4 text-emerald-500" />
                  Log CQI Improvement Action
                </Link>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin / HOD Dashboard"
        subtitle="Institutional Outcome-Based Education analytics & NCEAC accreditation overview"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Dashboard' }]}
        actions={
          <Link to="/admin/sar-reports" className="saas-btn-primary">
            <FileText className="h-4 w-4" />
            SAR Reports
          </Link>
        }
      />

      <WelcomeOrbitBanner
        eyebrow="OBE Intelligence Overview"
        title="Track outcomes, close the CQI loop, and stay accreditation-ready."
        description="Monitor CLO/PLO attainment, review risk signals, and move from evidence to NCEAC-ready actions in one workspace."
      />

      <div className="space-y-6">{widgets.map(renderWidget)}</div>
    </div>
  );
}
