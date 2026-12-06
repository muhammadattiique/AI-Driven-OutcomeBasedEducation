import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import { Download } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { exportToCsv, getRiskMeta } from '@/utils/helpers';
import { useToast } from '@/context/ToastContext';

export function AdminAnalyticsPage() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartTheme = useChartTheme();

  useEffect(() => {
    adminService.getDashboardOverview().then((res) => {
      setOverview(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Institutional Attainment Analytics"
        subtitle="Cross-program CLO/PLO attainment trends and department benchmarks"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Attainment Analytics' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="PLO Attainment vs 65% Benchmark" subtitle="Program-wide outcome distribution">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overview.ploAttainment} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="code" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Legend />
              <Bar dataKey="attainment" name="Attainment (%)" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="target" name="Target (%)" fill="#94A3B8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Multi-Semester Attainment Velocity" subtitle="5-term academic progression">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={overview.semesterTrends} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="semester" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[55, 90]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="cloAvg" name="CLO Avg (%)" stroke="#4F46E5" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="ploAvg" name="PLO Avg (%)" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

export function AdminAtRiskPage() {
  const { toast } = useToast();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [riskFilter, setRiskFilter] = useState('At-Risk');

  useEffect(() => {
    adminService.getStudents().then((res) => {
      setStudents(res);
      setLoading(false);
    });
  }, []);

  const filtered = students.filter((s) => {
    if (riskFilter === 'All') return true;
    if (riskFilter === 'At-Risk') return s.riskLevel !== 'Low Risk';
    return s.riskLevel === riskFilter;
  });

  const columns = [
    { key: 'regNo', header: 'Reg No', sortable: true, render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student', sortable: true },
    { key: 'program', header: 'Program', sortable: true },
    {
      key: 'riskLevel',
      header: 'Predicted Risk',
      render: (r) => {
        const meta = getRiskMeta(r.riskLevel);
        return <StatusBadge label={`${meta.label} (${r.confidence}% conf)`} variant={meta.variant} />;
      },
    },
    { key: 'weakClos', header: 'Weak CLOs / PLOs', render: (r) => <span className="text-xs">{[...(r.weakClos || []), ...(r.weakPlos || [])].join(', ') || 'On Track'}</span> },
    { key: 'intervention', header: 'Suggested Intervention', render: (r) => <span className="text-xs text-slate-500 dark:text-slate-400">{r.intervention || 'Continue regular tracking'}</span> },
  ];

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="At-Risk Students Early Warning"
        subtitle="predictive risk indicators combining CLO scores, assessment trends, and suggested interventions"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'At-Risk Students' }]}
        actions={
          <button
            type="button"
            onClick={() => {
              exportToCsv('at-risk-students.csv', filtered);
              toast.success('Exported CSV', 'At-risk cohort exported.');
            }}
            className="saas-btn-secondary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search at-risk students..."
        filterSlot={
          <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="saas-select py-2 w-44">
            <option value="At-Risk">High & Moderate Risk</option>
            <option value="High Risk">High Risk Only</option>
            <option value="Moderate Risk">Moderate Risk Only</option>
            <option value="All">All Students</option>
          </select>
        }
      />
    </div>
  );
}
