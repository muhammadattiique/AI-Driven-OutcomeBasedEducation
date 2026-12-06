import React, { useEffect, useState } from 'react';
import { studentService } from '@/services/student/studentService';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { getAttainmentMeta } from '@/utils/helpers';

export function StudentAssessmentsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getDashboardOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessments & Schedule"
        subtitle="Track upcoming quizzes, assignments, midterms, and finals across your enrolled courses"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Assessments' }]}
      />
      <div className="space-y-3">
        {data.upcomingAssessments.map((a) => (
          <div key={a.id} className="saas-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{a.courseCode} • {a.type}</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{a.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Due: {a.dueDate} • Total Marks: {a.totalMarks} ({a.weightage}% Weight)</p>
            </div>
            <StatusBadge label={a.status} variant="info" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentGradesPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getGradesAndHistory().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'course', header: 'Course', render: (r) => <span className="font-semibold text-indigo-600 dark:text-indigo-400">{r.course}</span> },
    { key: 'title', header: 'Course Title' },
    { key: 'quiz', header: 'Quizzes' },
    { key: 'assignment', header: 'Assignments' },
    { key: 'midterm', header: 'Midterm' },
    { key: 'currentPct', header: 'Weighted %', render: (r) => <span className="font-bold">{r.currentPct}%</span> },
    { key: 'projectedGrade', header: 'Projected Grade', render: (r) => { const m = getAttainmentMeta(r.currentPct); return <StatusBadge label={r.projectedGrade} variant={m.variant} />; } },
  ];

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Grades & Assessment Breakdown"
        subtitle="Itemized scores and projected course grades"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Grades' }]}
      />
      <DataTable columns={columns} data={data.grades} searchPlaceholder="Search courses..." />
    </div>
  );
}

export function StudentHistoryPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getGradesAndHistory().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Learning History"
        subtitle="Chronological log of AI Tutor sessions, remedial modules, and assessments"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Learning History' }]}
      />
      <div className="space-y-3">
        {data.history.map((item, idx) => (
          <div key={idx} className="saas-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{item.course}</span>
              <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">{item.activity}</p>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">{item.date} • {item.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
