import React, { useEffect, useState } from 'react';
import { Plus, Eye, Edit3 } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';
import { getAttainmentMeta } from '@/utils/helpers';

export function CoursesPage() {
  const { toast } = useToast();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [programFilter, setProgramFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState(null);
  const [form, setForm] = useState({ id: null, code: '', title: '', creditHours: '3 (3-0)', instructorName: 'Dr. Ayesha Siddiqa', semester: 'Fall 2026', programCode: 'BS-SE' });

  useEffect(() => {
    adminService.getCourses().then((res) => {
      setCourses(res);
      setLoading(false);
    });
  }, []);

  const filtered = courses.filter((c) => programFilter === 'All' || c.programCode === programFilter);

  const handleSave = async (e) => {
    e.preventDefault();
    const saved = await adminService.saveCourse(form);
    setCourses((prev) => (form.id ? prev.map((c) => (c.id === form.id ? saved : c)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('Course Saved', `${saved.code} updated in the course catalog.`);
  };

  const columns = [
    { key: 'code', header: 'Course Code', sortable: true, render: (r) => <span className="font-semibold text-indigo-600 dark:text-indigo-400">{r.code}</span> },
    { key: 'title', header: 'Course Title', sortable: true },
    { key: 'creditHours', header: 'Credit Hrs' },
    { key: 'programCode', header: 'Program', sortable: true },
    { key: 'instructorName', header: 'Instructor', sortable: true },
    {
      key: 'cloAttainment',
      header: 'CLO Attainment',
      sortable: true,
      render: (r) => {
        const meta = getAttainmentMeta(r.cloAttainment);
        return <StatusBadge label={`${r.cloAttainment}% (${meta.label})`} variant={meta.variant} />;
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setDetailCourse(r)} aria-label="Course details" className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]">
            <Eye className="h-4 w-4 text-slate-500" />
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(r);
              setModalOpen(true);
            }}
            aria-label="Edit course"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]"
          >
            <Edit3 className="h-4 w-4 text-indigo-500" />
          </button>
        </div>
      ),
    },
  ];

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course Management"
        subtitle="Manage course offerings, credit hours, faculty assignments, and attainment status"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Courses' }]}
        actions={
          <button
            type="button"
            onClick={() => {
              setForm({ id: null, code: '', title: '', creditHours: '3 (3-0)', instructorName: 'Dr. Ayesha Siddiqa', semester: 'Fall 2026', programCode: 'BS-SE' });
              setModalOpen(true);
            }}
            className="saas-btn-primary"
          >
            <Plus className="h-4 w-4" />
            Add Course
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search by code, title, or instructor..."
        filterSlot={
          <select value={programFilter} onChange={(e) => setProgramFilter(e.target.value)} className="saas-select py-2 w-36">
            <option value="All">All Programs</option>
            <option value="BS-SE">BS-SE</option>
            <option value="BS-CS">BS-CS</option>
            <option value="BS-DS">BS-DS</option>
          </select>
        }
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={form.id ? 'Edit Course' : 'Add Course'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Course Code</label>
              <input className="saas-input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="CS-601" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Credit Hours</label>
              <input className="saas-input" required value={form.creditHours} onChange={(e) => setForm({ ...form, creditHours: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Course Title</label>
            <input className="saas-input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Advanced Software Engineering" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Program</label>
              <select className="saas-select" value={form.programCode} onChange={(e) => setForm({ ...form, programCode: e.target.value })}>
                <option value="BS-SE">BS-SE</option>
                <option value="BS-CS">BS-CS</option>
                <option value="BS-DS">BS-DS</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Semester</label>
              <input className="saas-input" value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Assigned Instructor</label>
            <input className="saas-input" required value={form.instructorName} onChange={(e) => setForm({ ...form, instructorName: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save Course</button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(detailCourse)} onClose={() => setDetailCourse(null)} title={detailCourse ? `${detailCourse.code} — ${detailCourse.title}` : ''}>
        {detailCourse && (
          <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p><strong>Instructor:</strong> {detailCourse.instructorName}</p>
            <p><strong>Program / Semester:</strong> {detailCourse.programCode} • {detailCourse.semester}</p>
            <p><strong>Enrolled Students:</strong> {detailCourse.enrolledCount}</p>
            <p><strong>Average CLO Attainment:</strong> {detailCourse.cloAttainment}%</p>
            <p className="pt-2 border-t border-slate-100 dark:border-[#1E2E4E]">{detailCourse.description || 'Course syllabus and CLO matrix linked in OBE repository.'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
