import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, CheckCircle2, Compass, Bot } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { studentService } from '@/services/student/studentService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { LoadingSkeleton } from '@/components/ui/States';
import { useToast } from '@/context/ToastContext';

export function PredictiveAnalyticsPage() {
  const [pred, setPred] = useState(null);
  const [loading, setLoading] = useState(true);
  const chartTheme = useChartTheme();

  useEffect(() => {
    studentService.getPredictions().then((res) => {
      setPred(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Academic Risk Analytics"
        subtitle="Early-warning attainment forecast generated from current assessment evidence"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Predictive Analytics' }]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="saas-card p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Predicted Risk Status</p>
          <StatusBadge label={pred.riskLevel} variant="warning" />
          <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">Model Confidence: <strong>{pred.confidence}%</strong></p>
        </div>
        <div className="saas-card p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Projected Final GPA</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{pred.predictedFinalGpa}</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400">Trending upward with remedial study</p>
        </div>
        <div className="saas-card p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Priority Outcomes to Strengthen</p>
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">{pred.weakClos.join(', ')}</p>
          <p className="text-xs text-slate-500">{pred.weakPlos.join(', ')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard className="lg:col-span-2" title="Actual vs Predicted Performance Trajectory" subtitle="Weekly outcome trajectory">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={pred.trendSeries} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="week" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <YAxis domain={[50, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="score" name="Actual Score (%)" stroke="#4F46E5" strokeWidth={2.5} connectNulls={false} />
              <Line type="monotone" dataKey="predicted" name="Projected (%)" stroke="#10B981" strokeDasharray="5 5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="saas-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="h-4 w-4 text-indigo-500" /> Contributing Factors
          </h3>
          {pred.factors.map((f) => (
            <div key={f.factor} className="rounded-xl border border-slate-100 dark:border-[#1E2E4E] p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{f.factor}</span>
                <span className={`text-[11px] font-semibold ${f.impact.includes('+') ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {f.impact}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{f.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AiRecommendationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getRemedialLearning().then((res) => {
      setItems(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Personalized AI Recommendations"
        subtitle="Targeted topics, learning gaps, and practice activities generated for your outcomes"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'AI Recommendations' }]}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item) => (
          <div key={item.id} className="saas-card p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{item.course.split('—')[0]}</span>
                <StatusBadge label={item.status} variant={item.progress === 100 ? 'success' : 'info'} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.clo}</h3>
              <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 rounded-lg p-2">{item.gap}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Suggested Resource:</strong> {item.resource}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400"><strong>Practice:</strong> {item.practicePrompt}</p>
            </div>
            <Link to="/student/ai-tutor" className="saas-btn-secondary w-full">
              <Bot className="h-4 w-4" /> Practice with AI Tutor
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RemedialLearningPage() {
  const { toast } = useToast();
  const [paths, setPaths] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getRemedialLearning().then((res) => {
      setPaths(res);
      setLoading(false);
    });
  }, []);

  const advanceModule = async (id) => {
    const updated = await studentService.toggleRemedialProgress(id);
    setPaths(updated);
    toast.success('Progress Updated', 'Completed next remedial practice unit.');
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Remedial Learning Paths"
        subtitle="Structured revision modules to strengthen borderline CLOs before final exams"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Remedial Learning' }]}
      />
      <div className="space-y-4">
        {paths.map((p) => (
          <div key={p.id} className="saas-card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{p.course}</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{p.clo}</h3>
              </div>
              <StatusBadge label={`${p.completedModules}/${p.totalModules} Modules • ${p.status}`} variant={p.progress === 100 ? 'success' : 'info'} />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{p.practicePrompt}</p>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F] overflow-hidden">
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${p.progress}%` }} />
            </div>
            <div className="flex justify-end">
              {p.progress < 100 ? (
                <button type="button" onClick={() => advanceModule(p.id)} className="saas-btn-primary py-2 text-xs">
                  <Compass className="h-3.5 w-3.5" /> Complete Next Module
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> Path Completed
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
