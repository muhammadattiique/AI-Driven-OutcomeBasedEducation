import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Network, Table, Link2, Target, Gauge, AlertTriangle, Sparkles, Check, X } from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable } from '@/components/tables/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal, ConfirmDialog } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { LazyScene3D, supportsWebGL } from '@/components/visuals/LazyScene3D';
import { HeroSceneFallback } from '@/components/visuals/HeroSceneFallback';
import { BLOOMS_LEVELS } from '@/constants';
import { ASSESSMENTS } from '@/mock/data/obeData';
import { useToast } from '@/context/ToastContext';
import { cn, getAttainmentMeta } from '@/utils/helpers';

const loadMappingGraphScene =() => import('@/components/visuals/MappingGraphScene');

export function AdminClosPage() {
  const { toast } = useToast();
  const [clos, setClos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ id: null, courseCode: 'CS-601', code: 'CLO-5', description: '', bloomLevel: 'C4', bloomName: 'Analyze', mappedPlos: ['PLO-3'] });

  useEffect(() => {
    adminService.getClos().then((res) => {
      setClos(res);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const bloomObj = BLOOMS_LEVELS.find((b) => b.level === form.bloomLevel) || BLOOMS_LEVELS[2];
    const saved = await adminService.saveClo({ ...form, bloomName: bloomObj.name });
    setClos((prev) => (form.id ? prev.map((c) => (c.id === form.id ? saved : c)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('CLO Saved', `${saved.courseCode} ${saved.code} saved.`);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminService.deleteClo(deleteTarget.id);
    setClos((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    toast.info('CLO Removed', `${deleteTarget.code} deleted from the outcome catalog.`);
  };

  const columns = [
    { key: 'courseCode', header: 'Course', sortable: true, render: (r) => <span className="font-semibold text-indigo-600 dark:text-indigo-400">{r.courseCode}</span> },
    { key: 'code', header: 'CLO', sortable: true, render: (r) => <span className="font-semibold">{r.code}</span> },
    { key: 'description', header: 'Statement', cellClassName: 'max-w-md' },
    { key: 'bloomLevel', header: "Bloom's Level", render: (r) => <StatusBadge label={`${r.bloomLevel} â€¢ ${r.bloomName}`} variant="indigo" /> },
    { key: 'attainment', header: 'Attainment', sortable: true, render: (r) => { const m = getAttainmentMeta(r.attainment); return <StatusBadge label={`${r.attainment}% (${m.label})`} variant={m.variant} />; } },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => { setForm(r); setModalOpen(true); }} aria-label="Edit CLO" className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]">
            <Edit3 className="h-4 w-4 text-indigo-500" />
          </button>
          <button type="button" onClick={() => setDeleteTarget(r)} aria-label="Delete CLO" className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10">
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
        title="CLO Management"
        subtitle="Manage Course Learning Outcomes and Bloom's cognitive levels across courses"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'CLOs' }]}
        actions={
          <button type="button" onClick={() => { setForm({ id: null, courseCode: 'CS-601', code: 'CLO-5', description: '', bloomLevel: 'C4', bloomName: 'Analyze', mappedPlos: ['PLO-3'] }); setModalOpen(true); }} className="saas-btn-primary">
            <Plus className="h-4 w-4" />
            Add CLO
          </button>
        }
      />

      <DataTable columns={columns} data={clos} searchPlaceholder="Search CLOs by course or description..." />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={form.id ? 'Edit CLO' : 'Add CLO'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Course</label>
              <input className="saas-input" required value={form.courseCode} onChange={(e) => setForm({ ...form, courseCode: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">CLO Code</label>
              <input className="saas-input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Bloom Level</label>
              <select className="saas-select" value={form.bloomLevel} onChange={(e) => setForm({ ...form, bloomLevel: e.target.value })}>
                {BLOOMS_LEVELS.map((b) => (
                  <option key={b.level} value={b.level}>{b.level} â€” {b.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">CLO Statement</label>
            <textarea rows={3} className="saas-input" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe measurable learning outcome..." />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save CLO</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} title="Delete CLO" message={`Delete ${deleteTarget?.courseCode} ${deleteTarget?.code} from the outcome records?`} />
    </div>
  );
}

export function AdminPlosPage() {
  const { toast } = useToast();
  const [plos, setPlos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ id: null, code: 'PLO-11', title: '', description: '', target: 65 });

  useEffect(() => {
    adminService.getPlos().then((res) => {
      setPlos(res);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const saved = await adminService.savePlo(form);
    setPlos((prev) => (form.id ? prev.map((p) => (p.id === form.id ? saved : p)) : [...prev, saved]));
    setModalOpen(false);
    toast.success('PLO Saved', `${saved.code} updated.`);
  };

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="PLO Management"
        subtitle="Program Learning Outcomes aligned with NCEAC & Washington Accord graduate attributes"
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'PLOs' }]}
        actions={
          <button type="button" onClick={() => { setForm({ id: null, code: `PLO-${plos.length + 1}`, title: '', description: '', target: 65 }); setModalOpen(true); }} className="saas-btn-primary">
            <Plus className="h-4 w-4" />
            Add PLO
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plos.map((p) => {
          const meta = getAttainmentMeta(p.attainment);
          return (
            <div key={p.id} className="saas-card p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{p.code}</span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{p.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge label={`${p.attainment}% (${meta.label})`} variant={meta.variant} />
                  <button type="button" onClick={() => { setForm(p); setModalOpen(true); }} aria-label={`Edit ${p.code}`} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1B2C4F]">
                    <Edit3 className="h-4 w-4 text-slate-500" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{p.description}</p>
              <div>
                <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                  <span>Courses Mapped: {p.coursesMapped}</span>
                  <span>Target KPI: {p.target}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F] overflow-hidden">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: `${p.attainment}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={form.id ? 'Edit PLO' : 'Add PLO'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Code</label>
              <input className="saas-input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Target KPI (%)</label>
              <input type="number" className="saas-input" required value={form.target} onChange={(e) => setForm({ ...form, target: Number(e.target.value) })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Title</label>
            <input className="saas-input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Description</label>
            <textarea rows={3} className="saas-input" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save PLO</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AdminMappingsPage() {
  const { toast } = useToast();
  const [clos, setClos] = useState([]);
  const [plos, setPlos] = useState([]);
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState(() => (supportsWebGL() ? 'graph' : 'matrix'));
  const [selection, setSelection] = useState(null);
  const [showGaps, setShowGaps] = useState(true);
  const [drafts, setDrafts] = useState([]);

  useEffect(() => {
    Promise.all([adminService.getClos(), adminService.getPlos(), adminService.getMappings()]).then(([c, p, m]) => {
      setClos(c);
      setPlos(p.slice(0, 8));
      setMappings(m);
      const firstMapped = c.find((clo) => m.some((mapping) => mapping.cloId === clo.id)) || c[0];
      if (firstMapped) setSelection({ kind: 'clo', id: firstMapped.id });
      setLoading(false);
    });
  }, []);

  const getWeight = (cloId, ploCode) => {
    const found = mappings.find((m) => m.cloId === cloId && m.ploCode === ploCode);
    return found ? found.weight : 0;
  };

  const cycleWeight = async (clo, ploCode) => {
    const current = getWeight(clo.id, ploCode);
    const nextWeight = (current + 1) % 4;
    await adminService.updateMapping({
      cloId: clo.id,
      courseCode: clo.courseCode,
      cloCode: clo.code,
      ploCode,
      weight: nextWeight,
    });
    const updated = await adminService.getMappings();
    setMappings(updated);
    toast.info('Mapping Updated', `${clo.courseCode} ${clo.code} â†’ ${ploCode} set to ${nextWeight === 0 ? 'Unmapped' : `Level ${nextWeight}`}`);
  };

  if (loading) return <LoadingSkeleton rows={5} />;

  const badgeStyle = (w) => {
    if (w === 3) return 'bg-indigo-600 text-white border-indigo-600';
    if (w === 2) return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-500/20 dark:text-blue-200 dark:border-blue-500/30';
    if (w === 1) return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-500/30';
    return 'bg-slate-50 text-slate-400 border-slate-200 dark:bg-[#0F192E] dark:border-[#24365A]';
  };

  const selectedClo =
    selection?.kind === 'clo' ? clos.find((clo) => clo.id === selection.id) : null;
  const selectedPlo =
    selection?.kind === 'plo' ? plos.find((plo) => plo.code === selection.code) : null;

  const handleSelect = (kind, key) => {
    setSelection(kind === 'clo' ? { kind: 'clo', id: key } : { kind: 'plo', code: key });
  };

  // Pick candidate CLOs for an unmapped PLO: syllabus-declared links first,
  // then CLOs that are not mapped anywhere yet, then highest attainment.
  const buildDrafts = (ploCode) => {
    const linked = new Set(
      mappings.filter((mapping) => mapping.ploCode === ploCode).map((mapping) => mapping.cloId)
    );
    const mappedAnywhere = new Set(mappings.map((mapping) => mapping.cloId));
    const rank = (clo) => {
      const declared = clo.mappedPlos?.includes(ploCode) ? 2 : 0;
      const unmapped = mappedAnywhere.has(clo.id) ? 0 : 1;
      return declared + unmapped;
    };
    return [...clos]
      .filter((clo) => !linked.has(clo.id))
      .sort((a, b) => rank(b) - rank(a) || (b.attainment ?? 0) - (a.attainment ?? 0))
      .slice(0, 2)
      .map((clo) => ({
        cloId: clo.id,
        courseCode: clo.courseCode,
        cloCode: clo.code,
        ploCode,
        weight: 2,
      }));
  };

  const simulateFix = (ploCode) => {
    const next = buildDrafts(ploCode);
    if (!next.length) {
      toast.info('No candidates left', `Every CLO is already linked to ${ploCode}.`);
      return;
    }
    setDrafts(next);
    setSelection({ kind: 'plo', code: ploCode });
    toast.info('What-if preview', `${next.length} suggested link(s) staged for ${ploCode}.`);
  };

  const discardDrafts =() => {
    setDrafts([]);
    toast.info('Preview discarded', 'No mappings were changed.');
  };

  const applyDrafts = async () => {
    if (!drafts.length) return;
    const count = drafts.length;
    for (const draft of drafts) {
      await adminService.updateMapping(draft);
    }
    const updated = await adminService.getMappings();
    setMappings(updated);
    setDrafts([]);
    toast.success('Suggested links applied', `${count} CLO â†’ PLO alignment(s) saved.`);
  };

  const mappedCloIds = new Set(mappings.map((mapping) => mapping.cloId));
  const mappedPloCodes = new Set(mappings.map((mapping) => mapping.ploCode));
  const coverage = clos.length ? Math.round((mappedCloIds.size / clos.length) * 100) : 0;
  const averageWeight = mappings.length
    ? mappings.reduce((sum, mapping) => sum + (mapping.weight || 0), 0) / mappings.length
    : 0;

  const effectiveMappings = [
    ...mappings,
    ...drafts.filter((draft) => !mappings.some((mapping) => `${mapping.cloId}-${mapping.ploCode}` === `${draft.cloId}-${draft.ploCode}`)),
  ];
  const projectedCloIds = new Set(effectiveMappings.map((mapping) => mapping.cloId));
  const projectedPloCodes = new Set(effectiveMappings.map((mapping) => mapping.ploCode));
  const projectedCoverage = clos.length
    ? Math.round((projectedCloIds.size / clos.length) * 100)
    : 0;
  const projectedAvgWeight = effectiveMappings.length
    ? effectiveMappings.reduce((sum, mapping) => sum + (mapping.weight || 0), 0) /
      effectiveMappings.length
    : 0;
  const gapPlos = plos.filter((plo) => !mappedPloCodes.has(plo.code));
  const recommendations = gapPlos.flatMap((plo) =>
    buildDrafts(plo.code).map(({ cloId, ploCode }) => ({ cloId, ploCode }))
  );
  const hasDrafts = drafts.length > 0;

  const assessmentsByClo = (() => {
    const map = new Map();
    const normClo = (clo) => `${clo.courseCode}-${clo.code.replace(/^CLO-/, '')}`;
    (ASSESSMENTS || []).forEach((assessment) => {
      (assessment.questions || []).forEach((question) => {
        const ref = `${assessment.courseCode}-${question.clo.replace(/^CLO-/, '')}`;
        const matched = clos.find((clo) => normClo(clo) === ref);
        if (!matched) return;
        if (!map.has(matched.id)) map.set(matched.id, []);
        if (!map.get(matched.id).some((item) => item.id === assessment.id)) map.get(matched.id).push(assessment);
      });
    });
    return map;
  })();
  const selectedEvidence = selectedClo ? assessmentsByClo.get(selectedClo.id) || [] : [];

  const viewToggle = (
    <div
      role="group"
      aria-label="Mapping view mode"
      className="inline-flex rounded-lg border border-slate-200 dark:border-[#24365A] bg-slate-50 dark:bg-[#0F192E] p-0.5"
    >
      {[
        { id: 'graph', label: '3D Graph', Icon: Network },
        { id: 'matrix', label: 'Matrix', Icon: Table },
      ].map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => setView(id)}
          aria-pressed={view === id}
          className={cn(
 'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors',
            view === id
              ? 'bg-white dark:bg-[#1B2C4F] text-indigo-600 dark:text-indigo-300 shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          )}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="CLO-to-PLO Mapping Matrix"
        subtitle="Trace how course outcomes feed programme outcomes. Click a graph node to highlight weighted links, or switch to the editable matrix."
        breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'CLO/PLO Mapping' }]}
        actions={viewToggle}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Curriculum Coverage"
          value={`${hasDrafts ? projectedCoverage : coverage}%`}
          subtitle={hasDrafts ? `Preview Â· was ${coverage}%` : `${mappedCloIds.size} of ${clos.length} CLOs mapped`}
          icon={Network}
          accent={hasDrafts ? 'amber' : coverage >= 80 ? 'emerald' : coverage >= 50 ? 'indigo' : 'amber'}
        />
        <StatCard
          title="Active Links"
          value={hasDrafts ? effectiveMappings.length : mappings.length}
          subtitle={hasDrafts ? `Preview Â· ${effectiveMappings.length - mappings.length} added` : 'CLO â†’ PLO alignments'}
          icon={Link2}
          accent={hasDrafts ? 'amber' : 'blue'}
        />
        <StatCard
          title="PLOs Covered"
          value={`${hasDrafts ? projectedPloCodes.size : mappedPloCodes.size}/${plos.length}`}
          subtitle={hasDrafts ? `Preview Â· was ${mappedPloCodes.size}/${plos.length}` : 'Program outcomes fed by courses'}
          icon={Target}
          accent={hasDrafts ? 'amber' : mappedPloCodes.size === plos.length ? 'emerald' : 'amber'}
        />
        <StatCard
          title="Avg Link Strength"
          value={`${(hasDrafts ? projectedAvgWeight : averageWeight).toFixed(1)}/3`}
          subtitle={hasDrafts ? `Preview Â· was ${averageWeight.toFixed(1)}/3` : 'Depth of curriculum alignment'}
          icon={Gauge}
          accent={hasDrafts ? 'amber' : 'indigo'}
        />
      </div>

      {hasDrafts && (
        <div className="saas-card flex flex-col gap-3 border-amber-300/80 p-4 dark:border-amber-400/30 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                What-if preview Â· {drafts.length} suggested link{drafts.length === 1 ? '' : 's'}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Coverage <strong>{coverage}% â†’ {projectedCoverage}%</strong> Â· PLOs{' '}
                <strong>{mappedPloCodes.size}/{plos.length} â†’ {projectedPloCodes.size}/{plos.length}</strong> Â· Avg
                strength <strong>{averageWeight.toFixed(1)} â†’ {projectedAvgWeight.toFixed(1)}</strong>
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={applyDrafts}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-amber-600"
            >
              <Check className="h-3.5 w-3.5" />
              Apply links
            </button>
            <button
              type="button"
              onClick={discardDrafts}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-[#24365A] dark:text-slate-300 dark:hover:bg-[#1B2C4F]"
            >
              <X className="h-3.5 w-3.5" />
              Discard
            </button>
          </div>
        </div>
      )}

      {view === 'graph' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="saas-card p-5 lg:col-span-2">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Outcome Mapping Graph</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {mappings.length} active links across {clos.length} CLOs and {plos.length} PLOs
                  {gapPlos.length > 0 && (
                    <span className="ml-1 font-medium text-amber-600 dark:text-amber-400">
                      Â· {gapPlos.length} gap{gapPlos.length === 1 ? '' : 's'}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowGaps((value) => !value)}
                  aria-pressed={showGaps}
                  className={cn(
 'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors',
                    showGaps
                      ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-400/40 dark:bg-amber-500/15 dark:text-amber-300'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-[#24365A] dark:bg-[#0F192E] dark:text-slate-300'
                  )}
                >
                  <AlertTriangle className="h-3 w-3" />
                  <span className="hidden sm:inline">Gap analysis</span>
                  <span className="sm:hidden">Gaps</span>
                </button>
                <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-[#24365A] bg-slate-50 dark:bg-[#0F192E] px-2.5 py-1 text-[10px] font-semibold text-slate-500 dark:text-slate-300">
                  <Network className="h-3 w-3" />
                  WebGL
                </span>
              </div>
            </div>

            <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-slate-200/70 dark:border-[#24365A] bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#0C1628] dark:via-[#0F1B31] dark:to-[#101B3A]">
              <LazyScene3D
                load={loadMappingGraphScene}
                className="h-full w-full"
                fallback={<HeroSceneFallback />}
                sceneProps={{
                  clos,
                  plos,
                  mappings,
                  drafts,
                  recommendations,
                  showGaps,
                  selection,
                  onSelect: handleSelect,
                }}
                ariaLabel="3D CLO to PLO mapping graph with weighted links, curriculum gaps, and suggested fixes"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-3 text-[10px]">
                <div className="flex flex-wrap items-center gap-1.5 font-medium text-slate-500 dark:text-slate-300">
                  {[
                    { label: 'High', dot: 'bg-indigo-500' },
                    { label: 'Moderate', dot: 'bg-sky-400' },
                    { label: 'Low', dot: 'bg-emerald-400' },
                    { label: 'Gap', dot: 'bg-amber-400' },
                    { label: 'Suggested', dot: 'bg-amber-300 ring-2 ring-amber-300/40' },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-[#24365A] bg-white/85 dark:bg-[#0F192E]/85 backdrop-blur-md px-2.5 py-1"
                    >
                      <span className={cn('h-1.5 w-1.5 rounded-full', item.dot)} />
                      {item.label}
                    </span>
                  ))}
                </div>
                <span className="rounded-full border border-slate-200/80 dark:border-[#24365A] bg-white/85 dark:bg-[#0F192E]/85 backdrop-blur-md px-2.5 py-1 font-medium text-slate-500 dark:text-slate-300">
                  {hasDrafts ? 'Amber links are simulated' : 'Click a gap PLO to preview a fix'}
                </span>
              </div>
            </div>
          </div>

          <div className="saas-card p-5 space-y-4">
            {selectedClo && (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Selected CLO</span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {selectedClo.courseCode} Â· {selectedClo.code}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {selectedClo.description}
                    </p>
                  </div>
                  <StatusBadge label={`${selectedClo.bloomLevel} â€¢ ${selectedClo.bloomName}`} variant="indigo" />
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Mapping weights â€” click to cycle
                </p>
                <div className="space-y-1.5">
                  {plos.map((plo) => {
                    const weight = getWeight(selectedClo.id, plo.code);
                    return (
                      <div
                        key={plo.code}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 dark:border-[#1E2E4E] px-2.5 py-1.5"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{plo.code}</p>
                          <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">{plo.title}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => cycleWeight(selectedClo, plo.code)}
                          aria-label={`Set mapping weight for ${selectedClo.courseCode} ${selectedClo.code} to ${plo.code}`}
                          className={cn(
 'h-8 w-9 shrink-0 rounded-lg border text-xs font-bold transition-all hover:scale-105',
                            badgeStyle(weight)
                          )}
                        >
                          {weight === 0 ? 'â€”' : weight}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {selectedEvidence.length > 0 ? (
              <div className="space-y-2">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Assessment evidence
                </p>
                {selectedEvidence.length > 0 ? (
                  <div className="space-y-2">
                    {selectedEvidence.map((assessment) => (
                      <div
                        key={assessment.id}
                        className="rounded-lg border border-slate-100 dark:border-[#1E2E4E] bg-slate-50/70 px-2.5 py-2 dark:bg-[#0F192E]/60"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{assessment.title}</p>
                          <StatusBadge label={`${assessment.type} Â· ${assessment.status}`} variant="info" />
                        </div>
                        <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                          {assessment.weightage}% weightage Â· {assessment.totalMarks}/{assessment.totalMarks} marks
                        </p>
                        <div className="mt-1 space-y-0.5">
                          {assessment.questions.map((question) => (
                            <p key={question.id} className="text-[10px] text-slate-600 dark:text-slate-300 leading-relaxed">
                              â€¢ {question.text} <span className="font-semibold text-indigo-600 dark:text-indigo-400">â†’ {question.clo}</span>
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-lg border border-dashed border-slate-200 dark:border-[#24365A] px-3 py-3 text-center text-[11px] text-slate-400">
                    No assessment evidence is linked to this CLO yet.
                  </p>
                )}
              </div>
            ) : null}

            {selectedPlo && (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Selected PLO</span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {selectedPlo.code} Â· {selectedPlo.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {selectedPlo.description}
                    </p>
                  </div>
                  <StatusBadge
                    label={`${selectedPlo.attainment}%`}
                    variant={getAttainmentMeta(selectedPlo.attainment).variant}
                  />
                </div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Contributing CLOs
                </p>
                <div className="space-y-1.5">
                  {mappings
                    .filter((mapping) => mapping.ploCode === selectedPlo.code)
                    .map((mapping) => {
                      const clo = clos.find((item) => item.id === mapping.cloId);
                      if (!clo) return null;
                      return (
                        <div
                          key={mapping.cloId}
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 dark:border-[#1E2E4E] px-2.5 py-1.5"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{clo.code}</p>
                            <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                              {clo.courseCode} Â· {clo.bloomLevel}
                            </p>
                          </div>
                          <span
                            className={cn(
 'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold',
                              badgeStyle(mapping.weight)
                            )}
                          >
                            {mapping.weight}
                          </span>
                        </div>
                      );
                    })}
                  {mappings.filter((mapping) => mapping.ploCode === selectedPlo.code).length === 0 && (
                    <p className="rounded-lg border border-dashed border-amber-300/80 bg-amber-50/60 px-3 py-3 text-center text-[11px] text-amber-700 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
                      No CLOs mapped yet â€” use the gap analysis below to preview suggested links.
                    </p>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">
                  Select a CLO node (or switch to Matrix) to edit weights.
                </p>
              </>
            )}

            <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 dark:border-amber-400/25 dark:bg-amber-500/10">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Curriculum gaps
                </p>
                <span
                  className={cn(
 'rounded-full px-2 py-0.5 text-[10px] font-bold',
                    gapPlos.length
                      ? 'bg-amber-200/80 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200'
                      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                  )}
                >
                  {gapPlos.length}
                </span>
              </div>

              {gapPlos.length === 0 ? (
                <p className="mt-2 text-[11px] text-emerald-700 dark:text-emerald-300">
                  Every PLO has at least one contributing CLO.
                </p>
              ) : (
                <>
                  <p className="mt-2 text-[11px] leading-relaxed text-amber-800/80 dark:text-amber-200/80">
                    These PLOs have no mapped CLO. Preview a suggested link to see the coverage impact before saving.
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {gapPlos.map((plo) => {
                      const isPreviewing = drafts.some((draft) => draft.ploCode === plo.code);
                      return (
                        <div
                          key={plo.code}
                          className="flex items-center justify-between gap-2 rounded-lg bg-white/85 px-2.5 py-1.5 dark:bg-[#0F192E]/70"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{plo.code}</p>
                            <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">{plo.title}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => simulateFix(plo.code)}
                            className={cn(
 'inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold transition-colors',
                              isPreviewing
                                ? 'bg-amber-500 text-white'
                                : 'bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-200 dark:hover:bg-amber-500/30'
                            )}
                          >
                            <Sparkles className="h-3 w-3" />
                            {isPreviewing ? 'Previewing' : 'Preview fix'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="saas-card overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-[#1E2E4E] bg-slate-50 dark:bg-[#0E172B]">
                <th className="px-4 py-3 text-xs font-semibold text-slate-600 dark:text-slate-300">Course / CLO</th>
                {plos.map((p) => (
                  <th key={p.code} className="px-3 py-3 text-center text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <div>{p.code}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1E2E4E]">
              {clos.map((clo) => (
                <tr key={clo.id}>
                  <td className="px-4 py-3">
                    <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {clo.courseCode} â€¢ {clo.code} ({clo.bloomLevel})
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs truncate">{clo.description}</p>
                  </td>
                  {plos.map((p) => {
                    const w = getWeight(clo.id, p.code);
                    return (
                      <td key={p.code} className="px-2 py-2.5 text-center">
                        <button
                          type="button"
                          onClick={() => cycleWeight(clo, p.code)}
                          aria-label={`Set mapping weight for ${clo.courseCode} ${clo.code} to ${p.code}`}
                          className={cn(
 'h-9 w-11 rounded-xl border text-xs font-bold transition-all hover:scale-105',
                            badgeStyle(w)
                          )}
                        >
                          {w === 0 ? 'â€”' : w}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

