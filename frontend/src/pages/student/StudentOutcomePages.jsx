import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { BookOpen, BarChart3, Target, Award, Info, ChevronLeft, ChevronRight, Gauge, Layers3, Orbit, Pause, Play, Radar as RadarIcon, TrendingDown } from 'lucide-react';
import { studentService } from '@/services/student/studentService';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { ChartCard, useChartTheme } from '@/components/charts/ChartCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { LoadingSkeleton, ErrorState, EmptyState } from '@/components/ui/States';
import { HeroSceneFallback } from '@/components/visuals/HeroSceneFallback';
import { LazyScene3D, supportsWebGL } from '@/components/visuals/LazyScene3D';
import { getAttainmentMeta } from '@/utils/helpers';
import { cn } from '@/utils/helpers';

const loadCompetencyConstellationScene = () =>
  import('@/components/visuals/CompetencyConstellationScene');

export function StudentCoursesPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentService.getDashboardOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={4} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Enrolled Courses"
        subtitle={`${data.student.program} • Semester ${data.student.semester}`}
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'My Courses' }]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.enrolledCourses.map((c) => (
          <div key={c.id} className="saas-card p-5 flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/15 flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.code}</p>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{c.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{c.instructor} • {c.creditHours} CH</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentAttainmentPage() {
  const [tab, setTab] = useState('performance');
  const [overview, setOverview] = useState(null);
  const [clos, setClos] = useState([]);
  const [plos, setPlos] = useState([]);
  const [loading, setLoading] = useState(true);
  const chartTheme = useChartTheme();

  useEffect(() => {
    Promise.all([
      studentService.getDashboardOverview(),
      studentService.getCloAttainment(),
      studentService.getPloAttainment(),
    ]).then(([ov, c, p]) => {
      setOverview(ov);
      setClos(c);
      setPlos(p);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton rows={5} />;

  const tabs = [
    { id: 'performance', label: 'Performance Trend', icon: BarChart3 },
    { id: 'clos', label: 'CLO Attainment', icon: Target },
    { id: 'plos', label: 'PLO Attainment', icon: Award },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Attainment"
        subtitle="Track your performance trend, CLO mastery, and PLO progress in one place"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'My Attainment' }]}
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn('tab-pill', active ? 'tab-pill-active' : 'tab-pill-idle')}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'performance' && (
        <ChartCard title="Multi-Semester GPA & CLO Progression" subtitle="Historical trendline">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={overview.performanceHistory} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
              <XAxis dataKey="term" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <YAxis domain={[50, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
              <Tooltip contentStyle={chartTheme.tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="cloAvg" name="CLO Attainment (%)" stroke="#4F46E5" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {tab === 'clos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {clos.map((c) => {
            const meta = getAttainmentMeta(c.studentScore);
            return (
              <div key={c.id} className="saas-card p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {c.courseCode} • {c.code} ({c.bloomLevel} - {c.bloomName})
                    </span>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-1">{c.description}</p>
                  </div>
                  <StatusBadge label={`${c.studentScore}% (${meta.label})`} variant={meta.variant} />
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F] overflow-hidden">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: `${c.studentScore}%` }} />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>KPI Target: {c.target}%</span>
                  <span>Trend: <strong>{c.trend}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'plos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {plos.map((p) => {
            const meta = getAttainmentMeta(p.studentScore);
            return (
              <div key={p.id} className="saas-card p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{p.code}</span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</h3>
                  </div>
                  <StatusBadge label={`${p.studentScore}% (${meta.label})`} variant={meta.variant} />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{p.description}</p>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F] overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${p.studentScore}%` }} />
                </div>
                <p className="text-[11px] text-slate-400">Benchmark Target: {p.target}%</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
const TOUR_STEPS = [
  {
    title: 'Explore your competency radar',
    text: () => 'This 3D radar shows your PLO attainment. Each point represents a Program Learning Outcome and its current level.',
  },
  {
    title: 'Select a PLO node',
    text: () => 'Click any node to inspect the selected PLO, see its attainment, and understand where to focus.',
  },
  {
    title: 'Track growth over time',
    text: () => 'Use Play trajectory to see semester-by-semester progress and compare your current standing with the target.',
  },
];

const TRAJECTORY_LAST_INDEX = 5;

export function CompetencyRadarPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState(() => (supportsWebGL() ? '3d' : '2d'));
  const [selected, setSelected] = useState(null);
  const chartTheme = useChartTheme();
  const [tourOpen, setTourOpen] = useState(() => {
    try {
      return window.localStorage.getItem('obe.radar.tour.dismissed') !== '1';
    } catch {
      return true;
    }
  });
  const [tourStep, setTourStep] = useState(0);
  const [periodIndex, setPeriodIndex] = useState(5); // trajectory periods: Sem 3..Sem 7 (indices 0-4), Current (index 5) = live attainment
  const [playing, setPlaying] = useState(false);

  const dismissTour =() => {
    setTourOpen(false);
    try {
      window.localStorage.setItem('obe.radar.tour.dismissed', '1');
    } catch {}
  };
  const nextTour =() => setTourStep((step) => Math.min(step + 1, 2));
  const prevTour =() => setTourStep((step) => Math.max(step - 1, 0));
  const handleSelect = (plo) => {
    setSelected(plo);
    setTourOpen(false);
  };

  useEffect(() => {
    studentService.getDashboardOverview().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    if (periodIndex >= TRAJECTORY_LAST_INDEX) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setPeriodIndex((index) => Math.min(index + 1, TRAJECTORY_LAST_INDEX)), 2600);
    return () => clearTimeout(timer);
  }, [playing, periodIndex]);

  if (loading) return <LoadingSkeleton rows={5} />;

  const plos = data.ploRadar;
  const selectedPlo =
    plos.find((item) => item.plo === selected) ||
    [...plos].sort((a, b) => b.student - a.student)[0];
  const delta = selectedPlo.student - selectedPlo.target;
  const selectedMeta = getAttainmentMeta(selectedPlo.student);

  const ploAverage = Math.round(plos.reduce((sum, item) => sum + item.student, 0) / plos.length);
  const benchmark = Math.round(plos.reduce((sum, item) => sum + item.target, 0) / plos.length);
  const atOrAboveTarget = plos.filter((item) => item.student >= item.target).length;
  const growthAreas = plos.length - atOrAboveTarget;
  const cloCount = data.cloAttainment?.length ?? 0;

  const periods = [
    { term: 'Sem 3', value: 71 },
    { term: 'Sem 4', value: 73 },
    { term: 'Sem 5', value: 75 },
    { term: 'Sem 6', value: 77 },
    { term: 'Sem 7', value: 78.4 },
    { term: 'Current', value: null }, // live period falls back to the student's real per-PLO attainment
  ];
  const period = periods[Math.min(periodIndex, periods.length - 1)];
  const periodValue = period.value;
  const radarData = periodValue == null ? plos : plos.map((plo) => ({ ...plo, student: periodValue }));

  const viewToggle = (
    <div
      role="group"
      aria-label="Visualization mode"
      className="inline-flex rounded-lg border border-slate-200 dark:border-[#24365A] bg-slate-50 dark:bg-[#0F192E] p-0.5"
    >
      {[
        { id: '3d', label: '3D', Icon: Orbit },
        { id: '2d', label: '2D', Icon: RadarIcon },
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
      {view === '3d' && (
        <div className="ml-2 flex items-center gap-1 border-l border-slate-200 pl-2 dark:border-[#24365A]">
          <button
            type="button"
            onClick={() => setPeriodIndex((index) => Math.max(0, index - 1))}
            aria-label="Previous competency period"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1B2C4F]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">{period.term}</span>
          <button
            type="button"
            onClick={() => {
              setPeriodIndex(0);
              setPlaying(true);
            }}
            aria-label={playing ? 'Pause competency trajectory' : 'Play competency trajectory'}
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-indigo-600 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-500/15"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setPeriodIndex((index) => Math.min(periods.length - 1, index + 1))}
            aria-label="Next competency period"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1B2C4F]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Competency Radar"
        subtitle="Visual comparison of your PLO attainment against institutional 65% target benchmarks"
        breadcrumbs={[{ label: 'Student', to: '/student/dashboard' }, { label: 'Competency Radar' }]}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Average PLO Attainment"
          value={`${ploAverage}%`}
          subtitle={`${ploAverage >= benchmark ? '+' : ''}${ploAverage - benchmark}% vs benchmark`}
          icon={Gauge}
          accent={ploAverage >= benchmark ? 'emerald' : 'amber'}
        />
        <StatCard
          title="Outcomes On Target"
          value={`${atOrAboveTarget}/${plos.length}`}
          subtitle="PLOs at or above target"
          icon={Target}
          accent="indigo"
        />
        <StatCard
          title="Growth Areas"
          value={growthAreas}
          subtitle={growthAreas === 0 ? 'Every PLO is on track' : 'PLOs below benchmark'}
          icon={TrendingDown}
          accent={growthAreas === 0 ? 'emerald' : 'amber'}
        />
        <StatCard
          title="CLO Signals Tracked"
          value={cloCount}
          subtitle="Course outcomes feeding your PLOs"
          icon={Award}
          accent="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          className="lg:col-span-2"
          height="h-96"
          title={view === '3d' ? 'Competency Constellation' : 'PLO Competency Radar'}
          subtitle={
            view === '3d'
              ? 'Click a PLO node to inspect its attainment against target'
              : 'Hover any axis to inspect exact scores vs target'
          }
          action={viewToggle}
          ariaDescription={
            view === '3d'
              ? 'Interactive 3D constellation of PLO attainment versus target benchmark'
              : 'Radar chart comparing student PLO scores against the 65 percent target'
          }
        >
          {view === '3d' ? (
            <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/70 dark:border-[#24365A] bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#0C1628] dark:via-[#0F1B31] dark:to-[#101B3A]">
              <LazyScene3D
                load={loadCompetencyConstellationScene}
                className="h-full w-full"
                fallback={<HeroSceneFallback />}
                sceneProps={{
                  plos,
                  clos: data.cloAttainment,
                  selected: selectedPlo.plo,
                  onSelect: handleSelect,
                  periodValue,
                }}
                ariaLabel="3D competency constellation showing PLO attainment versus the 65 percent target"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-3 text-[10px]">
                <span className="rounded-full border border-slate-200/80 dark:border-[#24365A] bg-white/85 dark:bg-[#0F192E]/85 backdrop-blur-md px-3 py-1 font-medium text-slate-500 dark:text-slate-300">
                  Arc = attainment Â· tick = target Â· orbit = CLO
                </span>
                <span className="rounded-full border border-slate-200/80 dark:border-[#24365A] bg-white/85 dark:bg-[#0F192E]/85 backdrop-blur-md px-3 py-1 font-medium text-slate-500 dark:text-slate-300">
                  {view === '3d' ? 'Click a node to inspect' : 'Switch to 3D for the orbit view'}
                </span>
              </div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke={chartTheme.gridStroke} />
                <PolarAngleAxis dataKey="plo" tick={{ fill: chartTheme.tickFill, fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: chartTheme.tickFill, fontSize: 10 }} />
                <Radar name="Your Attainment (%)" dataKey="student" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.35} />
                <Radar name="Target Benchmark (%)" dataKey="target" stroke="#10B981" fill="#10B981" fillOpacity={0.1} />
                <Tooltip contentStyle={chartTheme.tooltipStyle} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        <div className="space-y-6">
          <div className="saas-card p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Selected outcome
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {selectedPlo.plo} Â· {selectedPlo.title}
                </h3>
              </div>
              <StatusBadge label={`${selectedPlo.student}% (${selectedMeta.label})`} variant={selectedMeta.variant} />
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              You are{' '}
              <strong className={delta >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                {Math.abs(delta)}% {delta >= 0 ? 'above' : 'below'}
              </strong>{' '}
              the {selectedPlo.target}% institutional benchmark for this outcome.
            </p>

            <div>
              <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                <span>Your attainment</span>
                <span>Target {selectedPlo.target}%</span>
              </div>
              <div className="relative h-2 rounded-full bg-slate-100 dark:bg-[#1B2C4F]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500"
                  style={{ width: `${selectedPlo.student}%` }}
                />
                <span
                  className="absolute top-1/2 h-3 w-0.5 -translate-y-1/2 rounded-full bg-emerald-500"
                  style={{ left: `${selectedPlo.target}%` }}
                  title={`Target ${selectedPlo.target}%`}
                />
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Jump to a PLO node
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {plos.map((item) => {
                  const active = item.plo === selectedPlo.plo;
                  const passed = item.student >= item.target;
                  return (
                    <button
                      key={item.plo}
                      type="button"
                      onClick={() => setSelected(item.plo)}
                      aria-pressed={active}
                      title={`${item.plo} â€” ${item.student}% vs ${item.target}% target`}
                      className={cn(
 'rounded-lg border px-1.5 py-1.5 text-[10px] font-bold transition-colors',
                        active
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400/60 dark:bg-indigo-500/15 dark:text-indigo-200'
                          : 'border-slate-200 dark:border-[#24365A] text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-400/50'
                      )}
                    >
                      <span className="block">{item.plo}</span>
                      <span className={cn('block text-[9px] font-semibold', passed ? 'text-emerald-500' : 'text-amber-500')}>
                        {item.student}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="saas-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Performance Interpretation</h3>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong>Peak Strength:</strong> PLO-5 (Modern Tool Usage) at <strong>86%</strong> demonstrates high
                proficiency in software tooling and automated testing workflows.
              </p>
              <p>
                <strong>Growth Opportunity:</strong> PLO-4 (Design / Development of Solutions) at <strong>62%</strong> is
                3% below target. Completing the CS-601 CLO-3 remedial module is projected to raise this above 70%.
              </p>
            </div>
          </div>
        </div>
      </div>

      {tourOpen && view === '3d' && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="saas-card w-full max-w-md p-6 space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-500">Guided tour</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{TOUR_STEPS[tourStep].title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{TOUR_STEPS[tourStep].text()}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTour}
                disabled={tourStep === 0}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 disabled:opacity-40 dark:border-[#24365A] dark:text-slate-300"
              >
                Back
              </button>
              {tourStep < TOUR_STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={nextTour}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={dismissTour}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Start learning
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {TOUR_STEPS.map((step, index) => (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setTourStep(index)}
                  aria-label={`Guided tour step ${index + 1}: ${step.title}`}
                  className={
                    index === tourStep
                      ? 'h-2 w-6 rounded-full bg-indigo-500'
                      : 'h-2 w-2 rounded-full bg-slate-300 dark:bg-[#24365A]'
                  }
                />
              ))}
            </div>
            <button type="button" onClick={dismissTour} className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200">
              Skip tour
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
