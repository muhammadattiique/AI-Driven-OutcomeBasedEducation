import React, { useEffect, useState } from 'react';
import { Plus, Eye, Edit3 } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';

export function ProgramsPage() {
  const { toast } = useToast();
  const [programs, setPrograms] = useState([]);
  const [plos, setPlos] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ id: null, code: '', name: '', departmentName: 'Software Engineering', degreeLevel: 'Undergraduate (4 Years)', creditHours: 134, accreditationBody: 'NCEAC', accreditationStatus: 'Category W — Self-Assessment' });

  useEffect(() => {
    Promise.all([adminService.getPrograms(), adminService.getPlos(), adminService.getCourses()]).then(([p, pl, c]) => {
      setPrograms(p);
      setPlos(pl);
      setCourses(c);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const saved = await adminService.saveProgram(form);
    setPrograms((prev) => (form.id ? prev.map((p) => (p.id === form.id ? saved : p)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('Program Saved', `${saved.name} updated.`);
  };

  const columns = [
    { key: 'code', header: 'Code', sortable: true, render: (r) => <span className="font-semibold text-indigo-600 dark:text-indigo-400">{r.code}</span> },
    { key: 'name', header: 'Program Name', sortable: true },
    { key: 'departmentName', header: 'Department', sortable: true },
    { key: 'creditHours', header: 'Credits', sortable: true },
    { key: 'avgPloAttainment', header: 'PLO Avg', sortable: true, render: (r) => `${r.avgPloAttainment}%` },
    { key: 'accreditationStatus', header: 'Accreditation', render: (r) => <StatusBadge label={r.accreditationStatus} variant="info" /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setSelected(r)} aria-label="View curriculum" className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]">
            <Eye className="h-4 w-4 text-slate-500" />
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(r);
              setModalOpen(true);
            }}
            aria-label="Edit program"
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
        title="Program Management"
        subtitle="Manage degree programs, curriculum credit structures, and associated PLOs"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Programs' }]}
        actions={
          <button
            type="button"
            onClick={() => {
              setForm({ id: null, code: '', name: '', departmentName: 'Software Engineering', degreeLevel: 'Undergraduate (4 Years)', creditHours: 132, accreditationBody: 'NCEAC', accreditationStatus: 'Initial Review' });
              setModalOpen(true);
            }}
            className="saas-btn-primary"
          >
            <Plus className="h-4 w-4" />
            Add Program
          </button>
        }
      />

      <DataTable columns={columns} data={programs} searchPlaceholder="Search programs..." />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={form.id ? 'Edit Program' : 'Add Program'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Program Code</label>
              <input className="saas-input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="BS-AI" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Credit Hours</label>
              <input type="number" className="saas-input" required value={form.creditHours} onChange={(e) => setForm({ ...form, creditHours: Number(e.target.value) })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Program Title</label>
            <input className="saas-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="BS Artificial Intelligence" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Department</label>
            <input className="saas-input" required value={form.departmentName} onChange={(e) => setForm({ ...form, departmentName: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save Program</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.code} — ${selected.name}` : ''}
        description="Curriculum courses & associated Program Learning Outcomes"
        size="lg"
      >
        {selected && (
          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Associated Courses</h4>
              <div className="space-y-2">
                {courses.filter((c) => c.programCode === selected.code || selected.code === 'BS-SE').slice(0, 4).map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-[#24365A] px-3 py-2 text-xs">
                    <span className="font-semibold">{c.code} — {c.title}</span>
                    <span className="text-slate-500">{c.creditHours} • {c.instructorName}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Program Learning Outcomes</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {plos.slice(0, 6).map((p) => (
                  <div key={p.id} className="rounded-xl bg-slate-50 dark:bg-[#0D162A] p-2.5 text-xs">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{p.code}:</span> {p.title} ({p.attainment}%)
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
