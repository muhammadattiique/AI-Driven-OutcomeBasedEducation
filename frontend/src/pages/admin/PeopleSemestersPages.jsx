import React, { useEffect, useState } from 'react';
import { Eye, Plus } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { getRiskMeta } from '@/utils/helpers';
import { useToast } from '@/context/ToastContext';

export function AdminFacultyPage({ embedded = false }) {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    adminService.getFaculty().then((res) => {
      setFaculty(res);
      setLoading(false);
    });
  }, []);

  const columns = [
    { key: 'name', header: 'Faculty Member', sortable: true, render: (r) => <span className="font-semibold text-slate-900 dark:text-white">{r.name}</span> },
    { key: 'designation', header: 'Designation', sortable: true },
    { key: 'department', header: 'Department', sortable: true },
    { key: 'assignedCourses', header: 'Courses', render: (r) => r.assignedCourses.join(', ') },
    { key: 'creditHoursLoad', header: 'Workload', sortable: true, render: (r) => `${r.creditHoursLoad} Cr Hrs` },
    { key: 'obeCompliance', header: 'OBE Compliance', sortable: true, render: (r) => <StatusBadge label={`${r.obeCompliance}%`} variant={r.obeCompliance >= 90 ? 'success' : 'warning'} /> },
    {
      key: 'actions',
      header: 'Profile',
      render: (r) => (
        <button type="button" onClick={() => setSelected(r)} className="saas-btn-secondary py-1 px-2.5 text-xs">
          <Eye className="h-3.5 w-3.5" /> View
        </button>
      ),
    },
  ];

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      {!embedded && (
        <PageHeader
          title="Faculty Directory & Workload"
          subtitle="Review teaching loads, course assignments, and OBE compliance overview"
          breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Faculty' }]}
        />
      )}
      <DataTable columns={columns} data={faculty} searchPlaceholder="Search faculty by name or department..." />

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name || 'Faculty Profile'}>
        {selected && (
          <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <p><strong>Designation:</strong> {selected.designation}</p>
            <p><strong>Department:</strong> {selected.department}</p>
            <p><strong>Email:</strong> {selected.email}</p>
            <p><strong>Assigned Courses:</strong> {selected.assignedCourses.join(', ')}</p>
            <p><strong>Total Students Taught:</strong> {selected.studentsTaught}</p>
            <p><strong>Avg CLO Attainment:</strong> {selected.avgCloAttainment}%</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function AdminStudentsPage({ embedded = false }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [programFilter, setProgramFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    adminService.getStudents().then((res) => {
      setStudents(res);
      setLoading(false);
    });
  }, []);

  const filtered = students.filter((s) => programFilter === 'All' || s.program === programFilter);

  const columns = [
    { key: 'regNo', header: 'Registration No', sortable: true, render: (r) => <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{r.regNo}</span> },
    { key: 'name', header: 'Student Name', sortable: true },
    { key: 'program', header: 'Program', sortable: true },
    { key: 'semester', header: 'Sem', sortable: true },
    { key: 'cloAvg', header: 'CLO Avg', sortable: true, render: (r) => `${r.cloAvg}%` },
    {
      key: 'riskLevel',
      header: 'Risk Status',
      render: (r) => {
        const meta = getRiskMeta(r.riskLevel);
        return <StatusBadge label={meta.label} variant={meta.variant} />;
      },
    },
    {
      key: 'actions',
      header: 'Profile',
      render: (r) => (
        <button type="button" onClick={() => setSelected(r)} className="saas-btn-secondary py-1 px-2.5 text-xs">
          <Eye className="h-3.5 w-3.5" /> Overview
        </button>
      ),
    },
  ];

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      {!embedded && (
        <PageHeader
          title="Student Directory"
          subtitle="View enrolled students, registration numbers, and OBE academic summaries"
          breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Students' }]}
        />
      )}

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search by Reg No or student name..."
        filterSlot={
          <select value={programFilter} onChange={(e) => setProgramFilter(e.target.value)} className="saas-select py-2 w-48">
            <option value="All">All Programs</option>
            <option value="BS Software Engineering">BS Software Engineering</option>
            <option value="BS Computer Science">BS Computer Science</option>
            <option value="BS Data Science">BS Data Science</option>
          </select>
        }
      />

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected ? `${selected.name} (${selected.regNo})` : ''}>
        {selected && (
          <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            <p><strong>Program:</strong> {selected.program} • Semester {selected.semester}</p>
            <p><strong>CGPA:</strong> {selected.cgpa}</p>
            <p><strong>Enrolled Courses:</strong> {selected.enrolledCourses.join(', ')}</p>
            <p><strong>CLO Attainment Avg:</strong> {selected.cloAvg}% • <strong>PLO Avg:</strong> {selected.ploAvg}%</p>
            <p><strong>Weak CLOs:</strong> {selected.weakClos?.length ? selected.weakClos.join(', ') : 'None flagged'}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function AdminSemestersPage() {
  const { toast } = useToast();
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ id: null, name: '', startDate: '2027-02-08', endDate: '2027-06-18', status: 'Planned' });

  useEffect(() => {
    adminService.getSemesters().then((res) => {
      setSemesters(res);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const saved = await adminService.saveSemester(form);
    setSemesters((prev) => (form.id ? prev.map((s) => (s.id === form.id ? saved : s)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('Semester Saved', `${saved.name} added to academic calendar.`);
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic Semesters"
        subtitle="Manage active, completed, and archived OBE assessment terms"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Semesters' }]}
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="saas-btn-primary">
            <Plus className="h-4 w-4" />
            Add Semester
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {semesters.map((s) => (
          <div key={s.id} className="saas-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{s.name}</h3>
              <StatusBadge label={s.status} variant={s.status === 'Active' ? 'success' : s.status === 'Completed' ? 'info' : 'neutral'} />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {s.startDate} → {s.endDate}
            </p>
            <div className="pt-2 border-t border-slate-100 dark:border-[#1E2E4E] flex justify-between text-xs">
              <span>Courses: <strong>{s.coursesRunning}</strong></span>
              <span>Avg Attainment: <strong>{s.attainmentAvg}%</strong></span>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Academic Semester">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Semester Name</label>
            <input className="saas-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Spring 2027" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Start Date</label>
              <input type="date" className="saas-input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">End Date</label>
              <input type="date" className="saas-input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save Semester</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AdminUsersPage() {
  const [tab, setTab] = useState('faculty');
  const tabs = [
    { id: 'faculty', label: 'Faculty' },
    { id: 'students', label: 'Students' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        subtitle="Manage faculty and student records from one place"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Users' }]}
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`tab-pill ${tab === t.id ? 'tab-pill-active' : 'tab-pill-idle'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'faculty' && <AdminFacultyPage embedded />}
      {tab === 'students' && <AdminStudentsPage embedded />}
    </div>
  );
}
