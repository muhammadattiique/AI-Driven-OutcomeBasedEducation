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
import { exportToCsv, getRiskMeta } from '@/utils/helpers';
import { useToast } from '@/context/ToastContext';

export function InstructorAnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartTheme = useChartTheme();

  useEffect(() => {
    instructorService.getDashboardOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="CLO & PLO Course Analytics"
        subtitle="Compare course outcome attainment against department benchmarks"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Analytics' }]}
      />

      <ChartCard title="CS-601 CLO Attainment Breakdown" subtitle="Course outcomes vs 65% KPI benchmark">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.cloSummary} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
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
    </div>
  );
}

export function InstructorStudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getStudents().then((res) => {
      setStudents(res);
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'regNo', header: 'Reg No', sortable: true, render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student', sortable: true },
    { key: 'cloAvg', header: 'CLO Avg', sortable: true, render: (r) => `${r.cloAvg}%` },
    { key: 'predictedScore', header: 'Projected %', sortable: true, render: (r) => `${r.predictedScore}%` },
    { key: 'riskLevel', header: 'Risk Level', render: (r) => { const m = getRiskMeta(r.riskLevel); return <StatusBadge label={m.label} variant={m.variant} />; } },
  ];

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Performance Roster"
        subtitle="Monitor individual student CLO scores across your assigned courses"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Students' }]}
      />
      <DataTable columns={columns} data={students} searchPlaceholder="Search students..." />
    </div>
  );
}

export function InstructorAtRiskPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getStudents().then((res) => {
      setStudents(res.filter((s) => s.riskLevel !== 'Low Risk'));
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'regNo', header: 'Reg No', render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student' },
    { key: 'riskLevel', header: 'Risk Status', render: (r) => { const m = getRiskMeta(r.riskLevel); return <StatusBadge label={m.label} variant={m.variant} />; } },
    { key: 'weakClos', header: 'Weak CLOs', render: (r) => r.weakClos?.join(', ') },
    { key: 'intervention', header: 'Recommended Action' },
  ];

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="At-Risk Students (Course Cohort)"
        subtitle="early-warning roster requiring instructor scaffolding before final exams"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'At-Risk Students' }]}
      />
      <DataTable columns={columns} data={students} searchPlaceholder="Search flagged students..." />
    </div>
  );
}

export function InstructorReportsPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    instructorService.getGradebook().then(setRows);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course OBE Reports"
        subtitle="Export course assessment summaries and CLO attainment evidence packages"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Reports' }]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'CS-601 CLO Attainment Summary Report', desc: 'Includes question-wise CLO mapping, cohort averages, and CQI observations.' },
          { title: 'CS-601 Complete Gradebook Export', desc: 'Export weighted marks and attainment tiers as CSV.' },
        ].map((rep) => (
          <div key={rep.title} className="saas-card p-5 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{rep.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{rep.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                exportToCsv('cs601-obe-report.csv', rows);
                toast.success('Report Exported', `${rep.title} downloaded as CSV.`);
              }}
              className="saas-btn-secondary w-fit"
            >
              <Download className="h-4 w-4" /> Download CSV Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
