import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2, Upload, Download } from 'lucide-react';
import { instructorService } from '@/services/instructor/instructorService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DataTable } from '@/components/tables/DataTable';
import { ConfirmDialog } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';
import { exportToCsv, getAttainmentMeta } from '@/utils/helpers';

export function MarksEntryPage() {
  const { toast } = useToast();
  const [course, setCourse] = useState('CS-601');
  const [assessment, setAssessment] = useState('Midterm Examination — Fall 2026');
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const questions = [
    { key: 'Q1', label: 'Q1 (CLO-1)', max: 8 },
    { key: 'Q2', label: 'Q2 (CLO-2)', max: 12 },
    { key: 'Q3', label: 'Q3 (CLO-3)', max: 10 },
  ];

  useEffect(() => {
    instructorService.getMarksRoster().then((res) => {
      setRoster(res);
      setLoading(false);
    });
  }, []);

  const updateScore = (studentId, qKey, max, rawVal) => {
    const val = Math.max(0, Math.min(max, Number(rawVal) || 0));
    setRoster((prev) =>
      prev.map((row) =>
        row.studentId === studentId
          ? { ...row, saved: false, scores: { ...row.scores, [qKey]: val } }
          : row
      )
    );
  };

  const handleSave = async (finalize = false) => {
    await instructorService.saveMarksRoster(roster, finalize);
    setRoster((prev) => prev.map((r) => ({ ...r, saved: true })));
    toast.success(
      finalize ? 'Marks Submitted' : 'Draft Saved',
      finalize ? 'Assessment marks finalized in local state.' : 'All unsaved entries saved locally.'
    );
  };

  const unsavedCount = roster.filter((r) => !r.saved).length;

  if (loading) return <LoadingSkeleton rows={6} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Spreadsheet Marks Entry"
        subtitle="Enter question-wise student marks with live total calculation and unsaved status tracking"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Marks Entry' }]}
        actions={
          <>
            <label className="saas-btn-secondary cursor-pointer">
              <Upload className="h-4 w-4" />
              Import CSV
              <input
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    toast.info('CSV Parsed', `Imported roster from ${e.target.files[0].name}`);
                  }
                }}
              />
            </label>
            <button type="button" onClick={() => handleSave(false)} className="saas-btn-secondary">
              <Save className="h-4 w-4" /> Save Draft ({unsavedCount})
            </button>
            <button type="button" onClick={() => setConfirmOpen(true)} className="saas-btn-primary">
              <CheckCircle2 className="h-4 w-4" /> Submit Final
            </button>
          </>
        }
      />

      <div className="saas-card p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Course</label>
          <select className="saas-select" value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="CS-601">CS-601 — Advanced Software Engineering</option>
            <option value="SE-502">SE-502 — Software Quality Assurance</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Assessment</label>
          <select className="saas-select" value={assessment} onChange={(e) => setAssessment(e.target.value)}>
            <option>Midterm Examination — Fall 2026</option>
            <option>Quiz 1 — Architectural Styles</option>
            <option>Assignment 1 — DDD Case Study</option>
          </select>
        </div>
      </div>

      <div className="saas-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-[#1E2E4E] bg-slate-50 dark:bg-[#0E172B] text-xs font-semibold text-slate-600 dark:text-slate-300">
              <th className="px-4 py-3">Reg No</th>
              <th className="px-4 py-3">Student Name</th>
              {questions.map((q) => (
                <th key={q.key} className="px-4 py-3 text-center">
                  {q.label} <span className="text-slate-400">/ {q.max}</span>
                </th>
              ))}
              <th className="px-4 py-3 text-center">Total / 30</th>
              <th className="px-4 py-3">Sync State</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#1E2E4E] text-sm">
            {roster.map((row) => {
              const total = questions.reduce((sum, q) => sum + (Number(row.scores[q.key]) || 0), 0);
              return (
                <tr key={row.studentId} className="hover:bg-slate-50/70 dark:hover:bg-[#15223E]/50">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">{row.regNo}</td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{row.name}</td>
                  {questions.map((q) => (
                    <td key={q.key} className="px-3 py-2 text-center">
                      <input
                        type="number"
                        min={0}
                        max={q.max}
                        aria-label={`${row.name} ${q.label}`}
                        value={row.scores[q.key] ?? 0}
                        onChange={(e) => updateScore(row.studentId, q.key, q.max, e.target.value)}
                        className="w-20 rounded-lg border border-slate-200 dark:border-[#24365A] bg-white dark:bg-[#0F192E] px-2.5 py-1.5 text-center text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="px-4 py-3 text-center font-bold text-slate-900 dark:text-white">{total}</td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      label={row.saved ? 'Saved' : 'Unsaved Edit'}
                      variant={row.saved ? 'success' : 'warning'}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => handleSave(true)}
        danger={false}
        confirmLabel="Submit Final Marks"
        title="Confirm Assessment Marks Submission"
        message="Submit all entered scores for CS-601? In production, this triggers Spring Boot CLO/PLO attainment recalculation."
      />
    </div>
  );
}

export function GradebookPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    instructorService.getGradebook().then((res) => {
      setRows(res);
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'regNo', header: 'Reg No', sortable: true, render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student', sortable: true },
    { key: 'quiz1', header: 'Quiz 1 (/15)', sortable: true },
    { key: 'assign1', header: 'Assign 1 (/20)', sortable: true },
    { key: 'midterm', header: 'Midterm (/30)', sortable: true },
    { key: 'weighted', header: 'Weighted %', sortable: true, render: (r) => <span className="font-bold">{r.weighted}%</span> },
    { key: 'clo3', header: 'CLO-3 %', sortable: true, render: (r) => `${r.clo3}%` },
    {
      key: 'status',
      header: 'Attainment Status',
      render: (r) => {
        const meta = getAttainmentMeta(r.weighted);
        return <StatusBadge label={r.status} variant={meta.variant} />;
      },
    },
  ];

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course Gradebook — CS-601"
        subtitle="Weighted scores, CLO attainment breakdown, and exportable roster"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Gradebook' }]}
        actions={
          <button
            type="button"
            onClick={() => {
              exportToCsv('cs601-gradebook.csv', rows);
              toast.success('Gradebook Exported', 'CSV file downloaded.');
            }}
            className="saas-btn-secondary"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
        }
      />
      <DataTable columns={columns} data={rows} searchPlaceholder="Search student or registration number..." />
    </div>
  );
}
