import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Users, Target, ClipboardList, ArrowRight } from 'lucide-react';
import { instructorService } from '@/services/instructor/instructorService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton } from '@/components/ui/States';
import { getAttainmentMeta } from '@/utils/helpers';

export function InstructorCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    instructorService.getMyCourses().then((res) => {
      setCourses(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Assigned Courses"
        subtitle="Select a course to manage CLOs, assessment blueprints, and student attainment"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'My Courses' }]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((c) => {
          const meta = getAttainmentMeta(c.cloAttainment);
          return (
            <div key={c.id} className="saas-card-hover p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.code} • {c.programCode}</span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{c.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{c.semester} • {c.creditHours}</p>
                </div>
                <StatusBadge label={`${c.cloAttainment}% (${meta.label})`} variant={meta.variant} />
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{c.description}</p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-[#1E2E4E] text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <Users className="h-4 w-4 text-indigo-500" /> {c.enrolledCount} Enrolled
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <BookOpen className="h-4 w-4 text-blue-500" /> {c.progress}% Covered
                </span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Link to={`/instructor/courses/${c.id}`} className="saas-btn-primary flex-1">
                  Course Details <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/instructor/marks-entry" className="saas-btn-secondary">
                  Marks
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function InstructorCourseDetailPage() {
  const { courseId } = useParams();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    instructorService.getCourseById(courseId).then((res) => {
      setDetail(res);
      setLoading(false);
    });
  }, [courseId]);

  if (loading) return <LoadingSkeleton rows={5} />;

  const { course, clos, assessments } = detail;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${course.code} — ${course.title}`}
        subtitle={`${course.programCode} • ${course.semester} • ${course.creditHours}`}
        breadcrumbs={[
          { label: 'Instructor', to: '/instructor/dashboard' },
          { label: 'Courses', to: '/instructor/courses' },
          { label: course.code },
        ]}
        actions={
          <Link to="/instructor/blueprints" className="saas-btn-primary">
            <ClipboardList className="h-4 w-4" />
            New Blueprint
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="saas-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="h-4 w-4 text-indigo-500" /> Course Learning Outcomes (CLOs)
          </h3>
          {clos.map((clo) => {
            const meta = getAttainmentMeta(clo.attainment);
            return (
              <div key={clo.id} className="rounded-xl border border-slate-100 dark:border-[#1E2E4E] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    {clo.code} • {clo.bloomLevel} ({clo.bloomName})
                  </span>
                  <StatusBadge label={`${clo.attainment}%`} variant={meta.variant} />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{clo.description}</p>
              </div>
            );
          })}
        </div>

        <div className="saas-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-blue-500" /> Assessments Summary
          </h3>
          {assessments.map((asm) => (
            <div key={asm.id} className="rounded-xl border border-slate-100 dark:border-[#1E2E4E] p-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{asm.title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {asm.type} • {asm.totalMarks} Marks ({asm.weightage}% Weight)
                </p>
              </div>
              <StatusBadge label={asm.status} variant={asm.status === 'Graded' ? 'success' : 'info'} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
