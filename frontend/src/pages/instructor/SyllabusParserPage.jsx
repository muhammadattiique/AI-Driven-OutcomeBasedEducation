import React, { useMemo, useState } from 'react';
import { Sparkles, CheckCircle2, Edit3, Save, FileText, Loader2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { aiService } from '@/services/ai/aiService';
import { PageHeader } from '@/components/ui/PageHeader';
import { FileUploader } from '@/components/ui/FileUploader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { BLOOMS_LEVELS } from '@/constants';
import { useToast } from '@/context/ToastContext';

export function SyllabusParserPage() {
  const { toast } = useToast();
  const chartTheme = useChartTheme();
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [editingIdx, setEditingIdx] = useState(null);

  const runParser = async (targetFile) => {
    setProcessing(true);
    setProgress(25);
    const timer = setInterval(() => {
      setProgress((p) => (p < 85 ? p + 15 : p));
    }, 180);

    try {
      const res = await aiService.parseSyllabus(targetFile);
      clearInterval(timer);
      setProgress(100);
      setResult(res);
      toast.success('Syllabus Parsed', `Extracted ${res.clos.length} CLOs with Bloom classifications.`);
    } finally {
      setProcessing(false);
    }
  };

  const bloomChartData = useMemo(() => {
    if (!result) return [];
    return BLOOMS_LEVELS.map((b) => ({
      name: `${b.level} ${b.name}`,
      count: result.clos.filter((c) => c.bloomLevel === b.level).length,
    }));
  }, [result]);

  const updateClo = (idx, field, val) => {
    setResult((prev) => ({
      ...prev,
      clos: prev.clos.map((c, i) => (i === idx ? { ...c, [field]: val } : c)),
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="NLP Syllabus Parser"
        subtitle="Upload PDF/DOCX course syllabi to extract CLOs, action verbs, and Bloom's 6 cognitive levels (NLP Pipeline)"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Syllabus Parser' }]}
        actions={
          <button
            type="button"
            onClick={() => runParser({ name: 'CS-601_Advanced_Software_Engineering_Syllabus_2026.pdf', size: 438272 })}
            className="saas-btn-secondary"
          >
            <Sparkles className="h-4 w-4 text-indigo-500" />
            Load Sample CS-601 Syllabus
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 saas-card p-5 space-y-4">
          <FileUploader
            accept=".pdf,.docx,.doc"
            selectedFile={file}
            onFileSelect={(f) => setFile(f)}
            onClear={() => setFile(null)}
            label="Drop course syllabus (PDF or DOCX) here, or browse"
            helperText="Extracts course outcomes, action verbs and Bloom levels from uploaded syllabi"
          />

          {processing && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-indigo-600 dark:text-indigo-400">
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Running NLP verb & Bloom classifier...
                </span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F] overflow-hidden">
                <div className="h-full bg-indigo-600 transition-all duration-200" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!file || processing}
              onClick={() => runParser(file)}
              className="saas-btn-primary"
            >
              <Sparkles className="h-4 w-4" />
              Parse Syllabus
            </button>
          </div>
        </div>

        <div className="saas-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Bloom&apos;s Taxonomy Reference (6 Tiers)</h3>
          <div className="space-y-2">
            {BLOOMS_LEVELS.map((b) => (
              <div key={b.level} className="flex items-center justify-between gap-2 text-xs">
                <span className={`rounded-lg px-2 py-0.5 font-semibold ${b.bgClass}`}>
                  {b.level} • {b.name}
                </span>
                <span className="text-slate-500 dark:text-slate-400 truncate">{b.verbs.slice(0, 3).join(', ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 saas-card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-[#1E2E4E] pb-3">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{result.fileName}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {result.courseTitle} • {result.extractedAt}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toast.success('CLOs Approved', 'Verified CLOs saved to the course record.')}
                  className="saas-btn-primary py-2"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Save & Approve All CLOs
                </button>
              </div>

              <div className="space-y-3">
                {result.clos.map((clo, idx) => (
                  <div key={clo.code} className="rounded-xl border border-slate-200 dark:border-[#24365A] p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{clo.code}</span>
                        <StatusBadge label={`Verb: ${clo.actionVerb}`} variant="info" showIcon={false} />
                        <StatusBadge label={`${clo.bloomLevel} • ${clo.bloomName}`} variant="indigo" showIcon={false} />
                        <StatusBadge label={`${clo.confidence}% Confidence`} variant="success" showIcon={false} />
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingIdx(editingIdx === idx ? null : idx)}
                        className="text-xs font-medium text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 hover:underline"
                      >
                        {editingIdx === idx ? <><Save className="h-3.5 w-3.5" /> Done</> : <><Edit3 className="h-3.5 w-3.5" /> Correct</>}
                      </button>
                    </div>

                    {editingIdx === idx ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={clo.statement}
                          onChange={(e) => updateClo(idx, 'statement', e.target.value)}
                          className="saas-input text-xs"
                        />
                        <select
                          value={clo.bloomLevel}
                          onChange={(e) => {
                            const b = BLOOMS_LEVELS.find((x) => x.level === e.target.value);
                            updateClo(idx, 'bloomLevel', b.level);
                            updateClo(idx, 'bloomName', b.name);
                          }}
                          className="saas-select text-xs w-48"
                        >
                          {BLOOMS_LEVELS.map((b) => (
                            <option key={b.level} value={b.level}>{b.level} — {b.name}</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-700 dark:text-slate-200">{clo.statement}</p>
                    )}

                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Suggested PLO Mapping: <strong>{clo.suggestedPlos.join(', ')}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <ChartCard title="Extracted Bloom Distribution" subtitle="Cognitive level spread across extracted CLOs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bloomChartData} margin={{ top: 8, right: 8, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: chartTheme.tickFill, fontSize: 10 }} angle={-20} textAnchor="end" interval={0} />
                  <YAxis allowDecimals={false} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
                  <Tooltip contentStyle={chartTheme.tooltipStyle} />
                  <Bar dataKey="count" name="CLOs" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </>
      )}
    </div>
  );
}
