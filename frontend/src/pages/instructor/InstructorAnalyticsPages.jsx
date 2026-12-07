import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Download } from 'lucide-react';
import { instructorService } from '@/services/instructor/instructorService';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { exportToCsv, getRiskMeta, cn } from '@/utils/helpers';
import { useToast } from '@/context/ToastContext';

export function InstructorAnalyticsHubPage() {
  const { toast } = useToast();
  const chartTheme = useChartTheme();
  const [tab, setTab] = useState('analytics');
  const [overview, setOverview] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([instructorService.getDashboardOverview(), adminService.getStudents()]).then(
      ([ov, sts]) => {
        setOverview(ov);
        setStudents(sts);
        setLoading(false);
      }
    );
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  const atRisk = students.filter((s) => s.riskLevel !== 'Low Risk');
  const tabs = [
    { id: 'analytics', label: 'CLO Analytics' },
    { id: 'students', label: 'Student Roster' },
    { id: 'at-risk', label: `At-Risk (${atRisk.length})` },
  ];

  const rosterColumns = [
    { key: 'regNo', header: 'Reg No', sortable: true, render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student', sortable: true },
    { key: 'cloAvg', header: 'CLO Avg', sortable: true, render: (r) => `${r.cloAvg}%` },
    { key: 'predictedScore', header: 'Projected %', sortable: true, render: (r) => `${r.predictedScore}%` },
    { key: 'riskLevel', header: 'Risk Level', render: (r) => { const m = getRiskMeta(r.riskLevel); return <StatusBadge label={m.label} variant={m.variant} />; } },
  ];

  const riskColumns = [
    { key: 'regNo', header: 'Reg No', render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student' },
    { key: 'riskLevel', header: 'Risk Status', render: (r) => { const m = getRiskMeta(r.riskLevel); return <StatusBadge label={m.label} variant={m.variant} />; } },
    { key: 'weakClos', header: 'Weak CLOs', render: (r) => (r.weakClos || []).join(', ') || '—' },
    { key: 'intervention', header: 'Recommended Action', render: (r) => r.intervention || 'Continue regular tracking' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course Analytics & Students"
        subtitle="Monitor CLO attainment, student performance, and at-risk cohorts in one place"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Analytics & Students' }]}
        actions={
          <button
            type="button"
            onClick={() => {
              const rows = tab === 'at-risk' ? atRisk : students;
              exportToCsv(`instructor-${tab}.csv`, rows);
              toast.success('Exported CSV', 'Current view exported.');
            }}
            className="saas-btn-secondary"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
        }
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn('tab-pill', tab === t.id ? 'tab-pill-active' : 'tab-pill-idle')}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'analytics' && (
        <ChartCard title="CS-601 CLO Attainment Breakdown" subtitle="Course outcomes vs 65% KPI benchmark">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overview.cloSummary} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="code" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Legend />
              <Bar dataKey="attainment" name="Attainment %" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="target" name="Target %" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {tab === 'students' && (
        <DataTable columns={rosterColumns} data={students} searchPlaceholder="Search students..." />
      )}

      {tab === 'at-risk' && (
        <DataTable columns={riskColumns} data={atRisk} searchPlaceholder="Search flagged students..." />
      )}
    </div>
  );
}
