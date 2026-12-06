import React, { useState } from 'react';
import { Sparkles, RefreshCw, Copy, CheckCircle2, Download, Loader2, ClipboardList } from 'lucide-react';
import { aiService } from '@/services/ai/aiService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { BLOOMS_LEVELS } from '@/constants';
import { useToast } from '@/context/ToastContext';
import { exportToCsv } from '@/utils/helpers';

export function AiQuestionGeneratorPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    course: 'CS-601',
    topic: 'Clean Architecture & Domain-Driven Design',
    clo: 'CLO-3',
    bloomLevel: 'C6 (Create)',
    questionType: 'Structured Scenario',
    difficulty: 'Moderate',
    count: 3,
    maxMarks: 10,
    instructions: 'Include an enterprise academic system constraint.',
  });
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);

  const handleGenerate = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const res = await aiService.generateQuestions(form);
      setQuestions(res.generated);
      toast.success('Questions Generated', `${res.generated.length} Bloom-aligned items ready.`);
    } finally {
      setLoading(false);
    }
  };

  const toggleApprove = (id) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, approved: !q.approved } : q)));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Question Generator"
        subtitle="Generate Bloom-calibrated assessment questions with grading guidance (Mock AI Studio)"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'AI Question Generator' }]}
        actions={
          questions.length > 0 && (
            <button
              type="button"
              onClick={() => {
                exportToCsv('ai-generated-questions.csv', questions);
                toast.success('Exported', 'Questions exported to CSV.');
              }}
              className="saas-btn-secondary"
            >
              <Download className="h-4 w-4" /> Export CSV
            </button>
          )
        }
      />

      <form onSubmit={handleGenerate} className="saas-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Course</label>
            <select className="saas-select" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>
              <option value="CS-601">CS-601 — Adv. Software Eng</option>
              <option value="SE-502">SE-502 — SQA & Testing</option>
              <option value="CS-403">CS-403 — ML & NLP</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Target CLO</label>
            <select className="saas-select" value={form.clo} onChange={(e) => setForm({ ...form, clo: e.target.value })}>
              <option value="CLO-1">CLO-1</option>
              <option value="CLO-2">CLO-2</option>
              <option value="CLO-3">CLO-3</option>
              <option value="CLO-4">CLO-4</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Bloom&apos;s Level</label>
            <select className="saas-select" value={form.bloomLevel} onChange={(e) => setForm({ ...form, bloomLevel: e.target.value })}>
              {BLOOMS_LEVELS.map((b) => (
                <option key={b.level} value={`${b.level} (${b.name})`}>{b.level} — {b.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Question Type</label>
            <select className="saas-select" value={form.questionType} onChange={(e) => setForm({ ...form, questionType: e.target.value })}>
              <option>Structured Scenario</option>
              <option>Short Analytical</option>
              <option>Design Blueprint</option>
              <option>MCQ with Justification</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">Topic</label>
            <input className="saas-input" required value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Difficulty</label>
            <select className="saas-select" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
              <option>Foundational</option>
              <option>Moderate</option>
              <option>Challenging</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold mb-1">Count</label>
              <input type="number" min={1} max={6} className="saas-input" value={form.count} onChange={(e) => setForm({ ...form, count: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Marks</label>
              <input type="number" min={1} className="saas-input" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <input
            className="saas-input sm:max-w-lg"
            placeholder="Additional prompt instructions..."
            value={form.instructions}
            onChange={(e) => setForm({ ...form, instructions: e.target.value })}
          />
          <button type="submit" disabled={loading} className="saas-btn-primary shrink-0">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate Questions
          </button>
        </div>
      </form>

      {questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div key={q.id} className="saas-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Question {idx + 1}</span>
                  <StatusBadge label={q.clo} variant="info" showIcon={false} />
                  <StatusBadge label={q.bloomLevel} variant="indigo" showIcon={false} />
                  <StatusBadge label={`${q.marks} Marks`} variant="neutral" showIcon={false} />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(q.question);
                      toast.info('Copied', 'Question text copied.');
                    }}
                    className="saas-btn-secondary py-1 px-2.5 text-xs"
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleApprove(q.id)}
                    className={q.approved ? 'saas-btn-primary py-1 px-2.5 text-xs' : 'saas-btn-secondary py-1 px-2.5 text-xs'}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> {q.approved ? 'Approved' : 'Approve'}
                  </button>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{q.question}</p>
              <div className="rounded-xl bg-slate-50 dark:bg-[#0D162A] p-3 text-xs text-slate-600 dark:text-slate-300">
                <strong>Suggested Grading Guidance:</strong> {q.guidance}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AiRubricGeneratorPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    assessment: 'Midterm Examination — Fall 2026',
    question: 'Design a fault-tolerant API gateway blueprint supporting OAuth2 and rate limiting.',
    clo: 'CLO-3',
    maxMarks: 10,
    criteriaNote: 'Focus on architectural accuracy, CLO traceability, and diagram clarity.',
  });
  const [loading, setLoading] = useState(false);
  const [rubric, setRubric] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await aiService.generateRubric(form);
      setRubric(res);
      toast.success('Rubric Generated', '4-tier performance rubric matrix ready.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Rubric Generator"
        subtitle="Create structured grading rubrics aligned with CLOs and mark distributions"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'AI Rubric Generator' }]}
      />

      <form onSubmit={handleGenerate} className="saas-card p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Assessment</label>
            <input className="saas-input" value={form.assessment} onChange={(e) => setForm({ ...form, assessment: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">CLO</label>
            <select className="saas-select" value={form.clo} onChange={(e) => setForm({ ...form, clo: e.target.value })}>
              <option value="CLO-1">CLO-1</option>
              <option value="CLO-2">CLO-2</option>
              <option value="CLO-3">CLO-3</option>
              <option value="CLO-4">CLO-4</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Maximum Marks</label>
            <input type="number" min={2} className="saas-input" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Question / Task Prompt</label>
          <textarea rows={2} className="saas-input" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="saas-btn-primary">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ClipboardList className="h-4 w-4" />}
            Generate Rubric Matrix
          </button>
        </div>
      </form>

      {rubric && (
        <div className="saas-card overflow-x-auto">
          <div className="p-4 border-b border-slate-100 dark:border-[#1E2E4E] flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{rubric.assessment} • {rubric.clo}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{rubric.question}</p>
            </div>
            <button
              type="button"
              onClick={() => toast.success('Rubric Attached', 'Saved to local assessment draft.')}
              className="saas-btn-secondary py-1.5 text-xs"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Save to Assessment
            </button>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-[#0E172B] border-b border-slate-100 dark:border-[#1E2E4E] text-slate-600 dark:text-slate-300">
                <th className="px-4 py-3">Evaluation Criterion</th>
                <th className="px-4 py-3 text-emerald-600 dark:text-emerald-400">Exemplary</th>
                <th className="px-4 py-3 text-blue-600 dark:text-blue-400">Proficient</th>
                <th className="px-4 py-3 text-amber-600 dark:text-amber-400">Developing</th>
                <th className="px-4 py-3 text-red-600 dark:text-red-400">Unsatisfactory</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1E2E4E]">
              {rubric.criteria.map((c) => (
                <tr key={c.name}>
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {c.name} <span className="block text-[11px] font-normal text-indigo-500">({c.weightMarks} Marks)</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.levels.exemplary}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.levels.proficient}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.levels.developing}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.levels.unsatisfactory}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
