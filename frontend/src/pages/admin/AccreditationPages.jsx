import React, { useEffect, useState } from 'react';
import {
  FileText,
  Plus,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Target,
  Layers,
  Paperclip,
  Download,
} from 'lucide-react';
import { adminService } from '@/services/admin/adminService';
import { reportService } from '@/services/reports/reportService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';
import { cn } from '@/utils/helpers';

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

const SAR_FALLBACK_PROGRAMS = [{ code: 'BS-SE', name: 'BS Software Engineering' }];

const formatStamp = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const progressTone = (value) => {
  if (value >= 90) return 'emerald';
  if (value >= 80) return 'indigo';
  if (value >= 70) return 'amber';
  return 'rose';
};

const criterionVariant = (status) => {
  if (status === 'Ready') return 'success';
  if (status === 'In Review') return 'info';
  if (status === 'Action Needed') return 'warning';
  return 'neutral';
};

function ProgressBar({ value = 0, tone = 'indigo', className }) {
  const tones = {
    indigo: 'bg-indigo-600',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
  };
  return (
    <div className={cn('h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-[#1B2C4F]', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-500', tones[tone] || tones.indigo)}
        style={{ width: `${Math.min(100, Math.max(0, Number(value) || 0))}%` }}
      />
    </div>
  );
}

function SarSectionTitle({ icon: Icon, title, hint }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <h3 className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-slate-600 dark:text-slate-300">
        <Icon className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
        {title}
      </h3>
      {hint && <span className="text-[11px] text-slate-400 dark:text-slate-500">{hint}</span>}
    </div>
  );
}

function SarSnapshot({ preview }) {
  const cqi = preview.cqiCase;
  const attainment = preview.attainment || {};
  const gapTone = cqi?.gap < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400';

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-indigo-100 dark:border-indigo-400/20 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-indigo-500/10 dark:via-[#0B1424] dark:to-cyan-500/10 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
              {preview.programCode} — {preview.programName || 'Program snapshot'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {[preview.department, preview.degreeLevel].filter(Boolean).join(' • ') || 'Self-assessment report'}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
              Cycle {preview.cycle || '2026-2027'} • Generated {formatStamp(preview.generatedAt)}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-baseline justify-end gap-1">
              <span className="font-display text-4xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                {preview.readiness}
              </span>
              <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">%</span>
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Cycle readiness
            </p>
          </div>
        </div>

        <ProgressBar value={preview.readiness} tone={progressTone(preview.readiness)} className="mt-4 h-2" />

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: 'Criteria ready', value: `${preview.criteriaReady}/${preview.criteriaTotal}` },
            { label: 'Evidence files', value: preview.evidenceTotal },
            { label: 'Missing artifacts', value: preview.missingTotal },
            { label: 'CLO attainment', value: `${attainment.cloAvg ?? '—'}%` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/70 bg-white/80 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="text-sm font-bold tabular-nums text-slate-900 dark:text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="space-y-2.5">
        <SarSectionTitle
          icon={CheckCircle2}
          title="NCEAC criteria compliance"
          hint={`${preview.missingTotal} open artifact${preview.missingTotal === 1 ? '' : 's'} across ${preview.criteriaTotal} criteria`}
        />
        <div className="space-y-2.5">
          {preview.criteria.map((c) => (
            <div
              key={c.id}
              className="rounded-xl border border-slate-200 bg-white/70 p-3 dark:border-[#24365A] dark:bg-[#0B1424]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">{c.code}</span>
                  <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">{c.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tabular-nums text-slate-900 dark:text-white">{c.progress}%</span>
                  <StatusBadge label={c.status} variant={criterionVariant(c.status)} />
                </div>
              </div>
              <ProgressBar value={c.progress} tone={progressTone(c.progress)} className="mt-2" />
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                  {c.evidenceCount} evidence files
                </span>
                {c.missingCount > 0 ? (
                  <span className="inline-flex items-center gap-1 font-medium text-amber-600 dark:text-amber-400">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                    {c.missingCount} missing
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    complete
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {cqi && (
        <section className="space-y-2.5">
          <SarSectionTitle
            icon={Target}
            title={`${cqi.criterion} — CQI case in focus`}
            hint="Weakest mapped CLO drives the improvement loop"
          />
          <div className="space-y-3 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-4 dark:border-amber-400/25 dark:bg-amber-500/[0.06]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {cqi.courseCode} • {cqi.cloCode} — {cqi.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{cqi.description}</p>
              </div>
              <StatusBadge label={cqi.gap < 0 ? 'Below Target' : 'On Target'} variant={cqi.gap < 0 ? 'warning' : 'success'} />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Attainment', value: `${cqi.attainment}%`, className: 'text-slate-900 dark:text-white' },
                { label: 'Target', value: `${cqi.target}%`, className: 'text-slate-900 dark:text-white' },
                { label: 'Gap', value: `${cqi.gap > 0 ? '+' : ''}${cqi.gap} pp`, className: gapTone },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/70 bg-white/80 px-3 py-2 dark:border-white/10 dark:bg-[#0B1424]/70"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p className={cn('text-sm font-bold tabular-nums', stat.className)}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white/80 p-3 dark:border-white/10 dark:bg-[#0B1424]/70">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                Linked CQI plan
              </p>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">{cqi.objective}</p>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{cqi.actionPlan}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span>
                  Owner <strong className="text-slate-700 dark:text-slate-200">{cqi.owner}</strong>
                </span>
                <span>
                  Target <strong className="text-slate-700 dark:text-slate-200">{cqi.targetDate}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ProgressBar value={cqi.progress} tone="amber" className="flex-1" />
                <span className="text-[11px] font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {cqi.progress}%
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {preview.plos?.length > 0 && (
        <section className="space-y-2.5">
          <SarSectionTitle
            icon={Layers}
            title="PLO attainment snapshot"
            hint={`${attainment.semester || 'Current semester'} • CLO ${attainment.cloAvg}% / PLO ${attainment.ploAvg}% vs ${attainment.target}% target`}
          />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {preview.plos.map((p) => (
              <div
                key={p.code}
                className="rounded-lg border border-slate-200 bg-white/70 px-3 py-2 dark:border-[#24365A] dark:bg-[#0B1424]/60"
                title={p.title}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-slate-700 dark:text-slate-200">{p.code}</span>
                  <span
                    className={cn(
                      'font-bold tabular-nums',
                      p.watch ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                    )}
                  >
                    {p.attainment}%
                  </span>
                </div>
                <ProgressBar value={p.attainment} tone={p.watch ? 'amber' : 'emerald'} className="mt-1.5" />
              </div>
            ))}
          </div>
        </section>
      )}

      {preview.annexures?.length > 0 && (
        <section className="space-y-2.5">
          <SarSectionTitle
            icon={Paperclip}
            title="Evidence & annexure manifest"
            hint={`${preview.evidenceTotal} indexed files`}
          />
          <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 dark:divide-white/5 dark:border-[#24365A]">
            {preview.annexures.map((annex) => (
              <div
                key={annex.code}
                className="flex items-center justify-between gap-3 bg-white/70 px-3 py-2.5 dark:bg-[#0B1424]/60"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {annex.code} — {annex.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {annex.items} file{annex.items === 1 ? '' : 's'}
                  </p>
                </div>
                <StatusBadge
                  label={annex.status}
                  variant={annex.status === 'Attached' ? 'success' : annex.status === 'Partial' ? 'warning' : 'neutral'}
                />
              </div>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
            Annexure merge, PDF/DOCX rendering, and signed approvals are produced by the reporting service once the
            backend snapshot pipeline ships.
          </p>
        </section>
      )}
    </div>
  );
}

export function SarReportsPage({ embedded = false }) {
  const { toast } = useToast();
  const [reports, setReports] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [program, setProgram] = useState('BS-SE');
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    Promise.all([reportService.getSarReports(), reportService.getSarPrograms()])
      .then(([reportList, programList]) => {
        setReports(reportList);
        setPrograms(programList?.length ? programList : SAR_FALLBACK_PROGRAMS);
        if (programList?.length && !programList.some((p) => p.code === 'BS-SE')) {
          setProgram(programList[0].code);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const generatePreview = async (programCode) => {
    setGenerating(true);
    try {
      const res = await reportService.generateSarPreview(programCode);
      setPreview(res);
      toast.success(
        'SAR Preview Generated',
        res.criteria?.length
          ? `Cycle readiness ${res.readiness}% — ${res.criteriaReady}/${res.criteriaTotal} criteria ready.`
          : 'Self-assessment report compiled.'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleGenerate = () => generatePreview(program);

  const handleOpenReport = async (report) => {
    const programCode = report.id.includes('BSCS') ? 'BS-CS' : 'BS-SE';
    setGenerating(true);
    try {
      const snapshot = await reportService.generateSarPreview(programCode);
      setPreview({
        ...snapshot,
        cycle: report.cycle,
        generatedAt: report.generatedAt,
        reportTitle: report.title,
        reportStatus: report.status,
      });
    } finally {
      setGenerating(false);
    }
  };

  const reportVariant = (status) => {
    if (status.startsWith('Finalized')) return 'success';
    if (status.startsWith('Draft')) return 'warning';
    return 'info';
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  const generateButton = (
    <button type="button" onClick={handleGenerate} disabled={generating} className="saas-btn-primary">
      {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
      {generating ? 'Compiling Snapshot…' : 'Generate SAR Preview'}
    </button>
  );

  const programPicker = (
    <select
      value={program}
      onChange={(e) => setProgram(e.target.value)}
      className="saas-select w-full text-xs font-semibold sm:w-56"
      aria-label="Select program for SAR preview"
    >
      {(programs.length ? programs : SAR_FALLBACK_PROGRAMS).map((p) => (
        <option key={p.code} value={p.code}>
          {p.code} — {p.name}
        </option>
      ))}
    </select>
  );

  return (
    <div className="space-y-6">
      {!embedded && (
        <PageHeader
          title="Self-Assessment Reports (SAR)"
          subtitle="Compile and preview NCEAC SAR documentation and historical review cycles"
          breadcrumbs={[{ label: 'Admin', to: '/admin/dashboard' }, { label: 'SAR Reports' }]}
          actions={
            <>
              {programPicker}
              {generateButton}
            </>
          }
        />
      )}
      {embedded && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
          {programPicker}
          {generateButton}
        </div>
      )}

      <div className="space-y-3">
        {reports.map((rep) => (
          <div key={rep.id} className="saas-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{rep.cycle}</span>
                <StatusBadge label={rep.status} variant={reportVariant(rep.status)} />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{rep.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Prepared by {rep.author} • Updated {rep.generatedAt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenReport(rep)}
              disabled={generating}
              className="saas-btn-secondary shrink-0"
            >
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eye className="h-4 w-4" />}
              Preview SAR
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreview(null)}
        title="NCEAC SAR Document Preview"
        description={preview?.reportTitle || preview?.programName || undefined}
        size="xl"
        footer={
          preview ? (
            <>
              <span className="mr-auto hidden text-[11px] text-slate-400 dark:text-slate-500 sm:inline">
                Preview only — generated from the current attainment snapshot.
              </span>
              <button type="button" onClick={() => setPreview(null)} className="saas-btn-secondary">
                Close
              </button>
              <button
                type="button"
                disabled
                title="PDF export ships with the FYP-2 reporting service"
                className="saas-btn-primary"
              >
                <Download className="h-4 w-4" />
                Export PDF (FYP-2)
              </button>
            </>
          ) : null
        }
      >
        {preview && (
          preview.criteria?.length ? (
            <SarSnapshot preview={preview} />
          ) : (
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-xl bg-slate-50 dark:bg-[#0D162A] border border-slate-200 dark:border-[#24365A] p-4 space-y-2">
                <p className="font-bold text-slate-900 dark:text-white">Executive Summary — {preview.programCode}</p>
                <p>{preview.summary}</p>
                <p className="text-xs text-slate-400">Timestamp: {formatStamp(preview.generatedAt)}</p>
              </div>
              <p className="text-xs text-slate-500">
                PDF and DOCX SAR packages are compiled from verified database snapshots and signed evidence files.
              </p>
            </div>
          )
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
