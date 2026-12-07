import React, { useEffect, useState } from 'react';
import { FileText, Plus, Eye, CheckCircle2, AlertTriangle } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { reportService } from '@/services/reports/reportService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';

export function NceacAccreditationPage({ embedded = false }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getAccreditationOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      {!embedded && (
        <PageHeader
          title="NCEAC Accreditation Workspace"
          subtitle="Track criterion readiness, evidence completeness, and missing SAR artifacts"
          breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'NCEAC Accreditation' }]}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.criteria.map((c) => (
          <div key={c.id} className="saas-card p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.code}</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{c.title}</h3>
              </div>
              <StatusBadge
                label={c.status}
                variant={c.status === 'Ready' ? 'success' : c.status === 'In Review' ? 'info' : 'warning'}
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500 dark:text-slate-400">Compliance Progress</span>
                <span className="font-bold text-slate-900 dark:text-white">{c.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F] overflow-hidden">
                <div className="h-full rounded-full bg-indigo-600" style={{ width: `${c.progress}%` }} />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-[#1E2E4E] text-xs">
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> {c.evidenceCount} Evidence Files
              </span>
              {c.missingCount > 0 ? (
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                  <AlertTriangle className="h-3.5 w-3.5" /> {c.missingCount} Missing
                </span>
              ) : (
                <span className="text-slate-400">0 Missing</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SarReportsPage({ embedded = false }) {
  const { toast } = useToast();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    reportService.getSarReports().then((res) => {
      setReports(res);
      setLoading(false);
    });
  }, []);

  const handleGenerate = async () => {
    const res = await reportService.generateSarPreview('BS-SE');
    setPreview(res);
    toast.success('SAR Preview Generated', 'Self-assessment report compiled.');
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      {!embedded && (
        <PageHeader
          title="Self-Assessment Reports (SAR)"
          subtitle="Compile and preview NCEAC SAR documentation and historical review cycles"
          breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'SAR Reports' }]}
          actions={
            <button type="button" onClick={handleGenerate} className="saas-btn-primary">
              <FileText className="h-4 w-4" />
              Generate SAR Preview
            </button>
          }
        />
      )}
      {embedded && (
        <div className="flex justify-end">
          <button type="button" onClick={handleGenerate} className="saas-btn-primary">
            <FileText className="h-4 w-4" />
            Generate SAR Preview
          </button>
        </div>
      )}

      <div className="space-y-3">
        {reports.map((rep) => (
          <div key={rep.id} className="saas-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{rep.cycle}</span>
                <StatusBadge label={rep.status} variant="info" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{rep.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Prepared by {rep.author} • Updated {rep.generatedAt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreview({ programCode: rep.id, summary: `${rep.title} — All 6 NCEAC criteria snapshots included in this preview.`, generatedAt: rep.generatedAt })}
              className="saas-btn-secondary shrink-0"
            >
              <Eye className="h-4 w-4" />
              Preview SAR
            </button>
          </div>
        ))}
      </div>

      <Modal open={Boolean(preview)} onClose={() => setPreview(null)} title="NCEAC SAR Document Preview" size="lg">
        {preview && (
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <div className="rounded-xl bg-slate-50 dark:bg-[#0D162A] border border-slate-200 dark:border-[#24365A] p-4 space-y-2">
              <p className="font-bold text-slate-900 dark:text-white">Executive Summary — {preview.programCode}</p>
              <p>{preview.summary}</p>
              <p className="text-xs text-slate-400">Timestamp: {preview.generatedAt}</p>
            </div>
            <p className="text-xs text-slate-500">
              PDF and DOCX SAR packages are compiled from verified database snapshots and signed evidence files.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export function CqiDocumentationPage({ embedded = false }) {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ id: null, objective: '', criterion: 'Criterion 4', owner: 'Dr. Ayesha Siddiqa', targetDate: '2027-01-20', status: 'In Progress', progress: 25, actionPlan: '' });

  useEffect(() => {
    adminService.getCqiItems().then((res) => {
      setItems(res);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const saved = await adminService.saveCqiItem(form);
    setItems((prev) => (form.id ? prev.map((c) => (c.id === form.id ? saved : c)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('CQI Plan Saved', 'Improvement objective recorded.');
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      {!embedded && (
        <PageHeader
          title="Continuous Quality Improvement (CQI)"
          subtitle="Document outcome gaps, responsible faculty owners, target dates, and completion progress"
          breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'CQI Documentation' }]}
          actions={
            <button type="button" onClick={() => setModalOpen(true)} className="saas-btn-primary">
              <Plus className="h-4 w-4" />
              New CQI Objective
            </button>
          }
        />
      )}
      {embedded && (
        <div className="flex justify-end">
          <button type="button" onClick={() => setModalOpen(true)} className="saas-btn-primary">
            <Plus className="h-4 w-4" />
            New CQI Objective
          </button>
        </div>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="saas-card p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {item.id} • {item.criterion}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">{item.objective}</h3>
              </div>
              <StatusBadge label={item.status} variant={item.status === 'Completed' ? 'success' : 'info'} />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{item.actionPlan}</p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-[#1E2E4E] text-xs text-slate-500">
              <span>Owner: <strong>{item.owner}</strong> • Target: <strong>{item.targetDate}</strong></span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{item.progress}% Complete</span>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add CQI Improvement Objective">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Improvement Objective</label>
            <input className="saas-input" required value={form.objective} onChange={(e) => setForm({ ...form, objective: e.target.value })} placeholder="Raise SE-301 CLO-2 attainment above 72%" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Responsible Person</label>
              <input className="saas-input" required value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Target Date</label>
              <input type="date" className="saas-input" value={form.targetDate} onChange={(e) => setForm({ ...form, targetDate: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Action Plan</label>
            <textarea rows={3} className="saas-input" required value={form.actionPlan} onChange={(e) => setForm({ ...form, actionPlan: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save CQI Item</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AccreditationReportsPage() {
  const [tab, setTab] = useState('accreditation');
  const tabs = [
    { id: 'accreditation', label: 'NCEAC Accreditation' },
    { id: 'sar', label: 'SAR Reports' },
    { id: 'cqi', label: 'CQI Documentation' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accreditation & Reports"
        subtitle="Manage NCEAC accreditation readiness, SAR reports, and CQI documentation in one place"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'Accreditation & Reports' }]}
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

      {tab === 'accreditation' && <NceacAccreditationPage embedded />}
      {tab === 'sar' && <SarReportsPage embedded />}
      {tab === 'cqi' && <CqiDocumentationPage embedded />}
    </div>
  );
}
