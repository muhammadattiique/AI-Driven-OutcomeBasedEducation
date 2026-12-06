import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Eye } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal, ConfirmDialog } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';

export function DepartmentsPage() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [detailItem, setDetailItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ id: null, code: '', name: '', faculty: 'University Institute of Information Technology', head: '' });

  useEffect(() => {
    adminService.getDepartments().then((res) => {
      setRows(res);
      setLoading(false);
    });
  }, []);

  const filtered = rows.filter((r) => statusFilter === 'All' || r.status === statusFilter);

  const openAdd =() => {
    setForm({ id: null, code: '', name: '', faculty: 'University Institute of Information Technology', head: '' });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setForm(item);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.code.trim() || !form.name.trim()) {
      toast.error('Validation Error', 'Department code and name are required.');
      return;
    }
    const saved = await adminService.saveDepartment(form);
    setRows((prev) => (form.id ? prev.map((r) => (r.id === form.id ? saved : r)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('Department Saved', `${saved.name} updated in local state.`);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminService.deleteDepartment(deleteTarget.id);
    setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    toast.info('Department Removed', `${deleteTarget.name} removed from the department directory.`);
  };

  const columns = [
    { key: 'code', header: 'Code', sortable: true, render: (r) => <span className="font-semibold text-indigo-600 dark:text-indigo-400">{r.code}</span> },
    { key: 'name', header: 'Department', sortable: true },
    { key: 'head', header: 'HOD / Chair', sortable: true },
    { key: 'programsCount', header: 'Programs', sortable: true },
    { key: 'avgCloAttainment', header: 'CLO Avg', sortable: true, render: (r) => `${r.avgCloAttainment}%` },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge label={r.status} variant={r.status === 'Active' ? 'success' : 'warning'} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setDetailItem(r)} aria-label="View details" className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]">
            <Eye className="h-4 w-4 text-slate-500" />
          </button>
          <button type="button" onClick={() => openEdit(r)} aria-label="Edit department" className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]">
            <Edit3 className="h-4 w-4 text-indigo-500" />
          </button>
          <button type="button" onClick={() => setDeleteTarget(r)} aria-label="Delete department" className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10">
            <Trash2 className="h-4 w-4 text-red-500" />
          </button>
        </div>
      ),
    },
  ];

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Department Management"
        subtitle="Manage academic departments, heads of department, and outcome averages"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Departments' }]}
        actions={
          <button type="button" onClick={openAdd} className="saas-btn-primary">
            <Plus className="h-4 w-4" />
            Add Department
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={filtered}
        searchPlaceholder="Search departments or HOD..."
        filterSlot={
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="saas-select py-2 w-36">
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Review">Review</option>
          </select>
        }
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={form.id ? 'Edit Department' : 'Add Department'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Department Code</label>
              <input className="saas-input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="UIIT-AI" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Department Name</label>
              <input className="saas-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Artificial Intelligence" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Faculty / Institute</label>
            <input className="saas-input" value={form.faculty} onChange={(e) => setForm({ ...form, faculty: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Head of Department</label>
            <input className="saas-input" required value={form.head} onChange={(e) => setForm({ ...form, head: e.target.value })} placeholder="Dr. Salman Qureshi" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save Department</button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(detailItem)} onClose={() => setDetailItem(null)} title={detailItem?.name || 'Department Details'}>
        {detailItem && (
          <div className="space-y-3 text-sm">
            <p><strong>Code:</strong> {detailItem.code}</p>
            <p><strong>Institute:</strong> {detailItem.faculty}</p>
            <p><strong>HOD:</strong> {detailItem.head}</p>
            <p><strong>Faculty Count:</strong> {detailItem.facultyCount} • <strong>Students:</strong> {detailItem.studentsCount}</p>
            <p><strong>Average CLO Attainment:</strong> {detailItem.avgCloAttainment}% • <strong>Average PLO Attainment:</strong> {detailItem.avgPloAttainment}%</p>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Department"
        message={`Remove ${deleteTarget?.name} from the department directory?`}
      />
    </div>
  );
}
