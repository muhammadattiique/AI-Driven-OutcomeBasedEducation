import React, { useEffect, useState } from 'react';
import { studentService } from '@/services/student/studentService';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { getAttainmentMeta } from '@/utils/helpers';

export function StudentAssessmentsGradesPage() {
  const [overview, setOverview] = useState(null);
  const [gradesData, setGradesData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([studentService.getDashboardOverview(), studentService.getGradesAndHistory()]).then(
      ([ov, gd]) => {
        setOverview(ov);
        setGradesData(gd);
        setLoading(false);
      }
    );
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
        title="Assessments & Grades"
        subtitle="Track upcoming assessments and your current grades in one place"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Assessments & Grades' }]}
      />

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Upcoming Assessments</h2>
        {overview.upcomingAssessments.map((a) => (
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

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Grades & Breakdown</h2>
        <DataTable columns={columns} data={gradesData.grades} searchPlaceholder="Search courses..." />
      </div>
    </div>
  );
}
