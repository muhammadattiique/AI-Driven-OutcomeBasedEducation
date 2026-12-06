import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Save, CheckCircle2 } from 'lucide-react';
import { instructorService } from '@/services/instructor/instructorService';
import { adminService } from '@/services/admin/adminService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Modal } from '@/components/ui/Modal';
import { LoadingSkeleton } from '@/components/ui/States';
import { BLOOMS_LEVELS } from '@/constants';
import { useToast } from '@/context/ToastContext';

export function InstructorClosPage() {
  const { toast } = useToast();
  const [clos, setClos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ id: null, courseCode: 'CS-601', code: 'CLO-5', description: '', bloomLevel: 'C4', mappedPlos: ['PLO-3'] });

  useEffect(() => {
    adminService.getClos().then((res) => {
      setClos(res.filter((c) => c.courseCode === 'CS-601' || c.courseCode === 'SE-502'));
      setLoading(false);
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const bloom = BLOOMS_LEVELS.find((b) => b.level === form.bloomLevel) || BLOOMS_LEVELS[2];
    const saved = await adminService.saveClo({ ...form, bloomName: bloom.name });
    setClos((prev) => (form.id ? prev.map((c) => (c.id === form.id ? saved : c)) : [saved, ...prev]));
    setModalOpen(false);
    toast.success('CLO Updated', `${saved.courseCode} ${saved.code} saved.`);
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course CLO Management"
        subtitle="Define and refine Course Learning Outcomes, Bloom tiers, and PLO mappings"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'CLO Management' }]}
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="saas-btn-primary">
            <Plus className="h-4 w-4" /> Create CLO
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clos.map((c) => (
          <div key={c.id} className="saas-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.courseCode} • {c.code}</span>
              <StatusBadge label={`${c.bloomLevel} • ${c.bloomName}`} variant="indigo" showIcon={false} />
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">{c.description}</p>
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-[#1E2E4E]">
              <span>Mapped PLOs: <strong>{c.mappedPlos?.join(', ')}</strong></span>
              <span>Attainment: <strong>{c.attainment}%</strong></span>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Course CLO">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <input className="saas-input" value={form.courseCode} onChange={(e) => setForm({ ...form, courseCode: e.target.value })} placeholder="CS-601" />
            <input className="saas-input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="CLO-5" />
            <select className="saas-select" value={form.bloomLevel} onChange={(e) => setForm({ ...form, bloomLevel: e.target.value })}>
              {BLOOMS_LEVELS.map((b) => <option key={b.level} value={b.level}>{b.level} — {b.name}</option>)}
            </select>
          </div>
          <textarea rows={3} className="saas-input" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe measurable outcome..." />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="saas-btn-secondary">Cancel</button>
            <button type="submit" className="saas-btn-primary">Save CLO</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function AssessmentBlueprintPage() {
  const { toast } = useToast();
  const [title, setTitle] = useState('Quiz 2 — Clean Architecture & Dependency Inversion');
  const [type, setType] = useState('Quiz');
  const [courseCode, setCourseCode] = useState('CS-601');
  const [totalMarks, setTotalMarks] = useState(20);
  const [weightage, setWeightage] = useState(10);
  const [questions, setQuestions] = useState([
    { id: 'Q1', text: 'Identify coupling flaws in the provided repository class.', maxMarks: 10, clo: 'CLO-2', bloom: 'C4' },
    { id: 'Q2', text: 'Design an inverted port interface for payment verification.', maxMarks: 10, clo: 'CLO-3', bloom: 'C6' },
  ]);

  const allocatedMarks = questions.reduce((sum, q) => sum + (Number(q.maxMarks) || 0), 0);
  const isValid = allocatedMarks === Number(totalMarks) && questions.length > 0 && title.trim().length > 0;

  const addQuestion =() => {
    setQuestions((prev) => [
      ...prev,
      { id: `Q${prev.length + 1}`, text: '', maxMarks: 5, clo: 'CLO-1', bloom: 'C2' },
    ]);
  };

  const updateQuestion = (idx, field, val) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, [field]: val } : q)));
  };

  const removeQuestion = (idx) => {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = async () => {
    if (!isValid) {
      toast.error('Blueprint Validation Failed', `Question marks sum (${allocatedMarks}) must equal Total Marks (${totalMarks}).`);
      return;
    }
    await instructorService.saveAssessmentBlueprint({
      courseId: 'CRS-601',
      courseCode,
      title,
      type,
      totalMarks: Number(totalMarks),
      weightage: Number(weightage),
      questions,
      status: 'Draft Saved',
    });
    toast.success('Blueprint Saved', `${title} added to assessments.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessment Blueprint Builder"
        subtitle="Map every assessment question to a CLO, Bloom's Taxonomy level, and exact mark allocation"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Blueprint Builder' }]}
        actions={
          <button type="button" onClick={handleSave} className="saas-btn-primary">
            <Save className="h-4 w-4" /> Save Blueprint Draft
          </button>
        }
      />

      <div className="saas-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2">
          <label className="block text-xs font-semibold mb-1">Assessment Title</label>
          <input className="saas-input" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Course</label>
          <select className="saas-select" value={courseCode} onChange={(e) => setCourseCode(e.target.value)}>
            <option value="CS-601">CS-601</option>
            <option value="SE-502">SE-502</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Assessment Type</label>
          <select className="saas-select" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Quiz">Quiz</option>
            <option value="Assignment">Assignment</option>
            <option value="Midterm">Midterm</option>
            <option value="Final">Final</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-semibold mb-1">Total Marks</label>
            <input type="number" className="saas-input" value={totalMarks} onChange={(e) => setTotalMarks(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Weight %</label>
            <input type="number" className="saas-input" value={weightage} onChange={(e) => setWeightage(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="saas-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Question Mapping</h3>
            <StatusBadge
              label={`Allocated: ${allocatedMarks} / ${totalMarks} Marks`}
              variant={isValid ? 'success' : 'warning'}
            />
          </div>
          <button type="button" onClick={addQuestion} className="saas-btn-secondary py-1.5 text-xs">
            <Plus className="h-3.5 w-3.5" /> Add Question
          </button>
        </div>

        <div className="space-y-3">
          {questions.map((q, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center rounded-xl border border-slate-200 dark:border-[#24365A] p-3">
              <div className="lg:col-span-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">Q{idx + 1}</div>
              <div className="lg:col-span-5">
                <input
                  className="saas-input py-2"
                  placeholder="Question prompt or objective..."
                  value={q.text}
                  onChange={(e) => updateQuestion(idx, 'text', e.target.value)}
                />
              </div>
              <div className="lg:col-span-2">
                <select className="saas-select py-2" value={q.clo} onChange={(e) => updateQuestion(idx, 'clo', e.target.value)}>
                  <option value="CLO-1">CLO-1</option>
                  <option value="CLO-2">CLO-2</option>
                  <option value="CLO-3">CLO-3</option>
                  <option value="CLO-4">CLO-4</option>
                </select>
              </div>
              <div className="lg:col-span-2">
                <select className="saas-select py-2" value={q.bloom} onChange={(e) => updateQuestion(idx, 'bloom', e.target.value)}>
                  {BLOOMS_LEVELS.map((b) => <option key={b.level} value={b.level}>{b.level} ({b.name})</option>)}
                </select>
              </div>
              <div className="lg:col-span-2 flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  className="saas-input py-2"
                  value={q.maxMarks}
                  onChange={(e) => updateQuestion(idx, 'maxMarks', Number(e.target.value))}
                />
                <button type="button" onClick={() => removeQuestion(idx)} aria-label="Remove question" className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function InstructorAssessmentsPage() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    instructorService.getAssessments().then((res) => {
      setList(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessments Overview"
        subtitle="Review created blueprints, mark weightages, and grading status"
        breadcrumbs={[{ label: 'Instructor', to: '/instructor/dashboard' }, { label: 'Assessments' }]}
        actions={
          <Link to="/instructor/blueprints" className="saas-btn-primary">
            <Plus className="h-4 w-4" /> New Blueprint
          </Link>
        }
      />

      <div className="space-y-3">
        {list.map((asm) => (
          <div key={asm.id} className="saas-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{asm.courseCode} • {asm.type}</span>
                <StatusBadge label={asm.status} variant={asm.status === 'Graded' ? 'success' : 'info'} />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{asm.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Total: {asm.totalMarks} Marks • Weightage: {asm.weightage}% • {asm.questions?.length || 0} Questions
              </p>
            </div>
            <Link to="/instructor/marks-entry" className="saas-btn-secondary shrink-0">
              <CheckCircle2 className="h-4 w-4" /> Enter / Edit Marks
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
