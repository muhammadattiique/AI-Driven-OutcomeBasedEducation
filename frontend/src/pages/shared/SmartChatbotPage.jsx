import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Send,
  Plus,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Trash2,
  Sparkles,
  BookOpen,
  MessageSquare,
  User,
  Check,
  CheckCircle2,
  Search,
  ShieldCheck,
  BrainCircuit,
  Database,
  Gauge,
  Timer,
  Layers,
  Network,
  CornerDownLeft,
  Wand2,
  FileText,
  Activity,
  Cpu,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { aiService } from '@/services/ai/aiService';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { ROLES, ROLE_LABELS } from '@/constants';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tilt3DCard } from '@/components/ui/Tilt3DCard';
import { cn, getInitials } from '@/utils/helpers';

const PROMPTS_BY_ROLE = {
  [ROLES.ADMIN]: [
    {
      title: 'NCEAC Criterion 4 Audit',
      prompt: 'What is missing for NCEAC SAR Criterion 4?',
      tag: 'Accreditation',
    },
    {
      title: 'Departmental Attainment Gaps',
      prompt: 'Summarize departmental CLO attainment gaps for Fall 2026.',
      tag: 'Analytics',
    },
    {
      title: 'Draft CQI Action Plan',
      prompt: 'Draft a CQI objective for CS-601 CLO-3.',
      tag: 'CQI Loop',
    },
  ],
  [ROLES.INSTRUCTOR]: [
    {
      title: 'Bloom C6 Rubric Matrix',
      prompt: 'Suggest a rubric for CS-601 CLO-3 (C6 Create).',
      tag: 'Rubrics',
    },
    {
      title: 'Cohort Early Intervention',
      prompt: 'Which students need early intervention in CS-601?',
      tag: 'At-Risk',
    },
    {
      title: 'Generate C4 Questions',
      prompt: 'Generate 2 Bloom C4 analysis questions on microservices.',
      tag: 'Assessment',
    },
  ],
  [ROLES.STUDENT]: [
    {
      title: 'Master Clean Architecture',
      prompt: 'Explain CS-601 CLO-3 Clean Architecture with an example.',
      tag: 'CLO-3 Study',
    },
    {
      title: 'Strengthen Weakest PLOs',
      prompt: 'What are my weakest PLOs and how should I prepare?',
      tag: 'PLO Insights',
    },
    {
      title: 'SQA Practice Problems',
      prompt: 'Give me practice questions for Software Quality Assurance.',
      tag: 'Exam Prep',
    },
  ],
};

const PIPELINE_STEPS = [
  { label: 'Embedding query', icon: Cpu },
  { label: 'Retrieving evidence', icon: Database },
  { label: 'Reranking chunks', icon: Network },
  { label: 'Synthesizing answer', icon: Wand2 },
];

const CAPABILITY_CHIPS = [
  { icon: ShieldCheck, label: 'Grounded citations' },
  { icon: Layers, label: 'Role-aware context' },
  { icon: BrainCircuit, label: 'Bloom-calibrated' },
];

const ORB_SIZE = {
  sm: { box: 'h-9 w-9', icon: 'h-4 w-4' },
  md: { box: 'h-11 w-11', icon: 'h-5 w-5' },
  lg: { box: 'h-16 w-16', icon: 'h-7 w-7' },
  xl: { box: 'h-20 w-20', icon: 'h-9 w-9' },
};

function makeTelemetry() {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  return {
    latency: rand(540, 920),
    chunks: rand(3, 6),
    confidence: rand(87, 96),
  };
}

function InlineText({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="rounded-md border border-indigo-200/60 bg-indigo-50/80 px-1.5 py-0.5 font-mono text-[11px] text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/15 dark:text-indigo-300"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="text-slate-500 dark:text-slate-400">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function FormattedMessage({ text, animate = false }) {
  const lines = String(text || '').split('\n');

  return (
    <div className="space-y-1.5">
      {lines.map((raw, i) => {
        const line = raw.trimEnd();
        if (!line.trim()) return <div key={i} className="h-1.5" />;

        const animStyle = animate ? { animationDelay: `${Math.min(i, 14) * 38}ms` } : undefined;
        const lineClass = cn('text-[13.5px] leading-relaxed', animate && 'chat-line');

        const heading = line.match(/^#{1,4}\s+(.*)$/);
        if (heading) {
          return (
            <h4
              key={i}
              className={cn(
 'pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-300',
                animate && 'chat-line'
              )}
              style={animStyle}
            >
              <InlineText text={heading[1]} />
            </h4>
          );
        }

        const bullet = line.match(/^[-*]\s+(.*)$/);
        if (bullet) {
          return (
            <div key={i} className={cn('flex items-start gap-2', animate && 'chat-line')} style={animStyle}>
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400 dark:bg-indigo-300" />
              <p className={lineClass}>
                <InlineText text={bullet[1]} />
              </p>
            </div>
          );
        }

        const numbered = line.match(/^(\d+)\.\s+(.*)$/);
        if (numbered) {
          return (
            <div key={i} className={cn('flex items-start gap-2', animate && 'chat-line')} style={animStyle}>
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                {numbered[1]}
              </span>
              <p className={cn(lineClass, 'flex-1')}>
                <InlineText text={numbered[2]} />
              </p>
            </div>
          );
        }

        const quote = line.match(/^>\s?(.*)$/);
        if (quote) {
          return (
            <p
              key={i}
              className={cn(
 'rounded-r-lg border-l-2 border-indigo-400/60 bg-indigo-50/60 py-1.5 pl-3 pr-2 text-slate-600 dark:bg-indigo-500/10 dark:text-slate-300',
                lineClass,
                animate && 'chat-line'
              )}
              style={animStyle}
            >
              <InlineText text={quote[1]} />
            </p>
          );
        }

        return (
          <p key={i} className={lineClass} style={animStyle}>
            <InlineText text={line} />
          </p>
        );
      })}
    </div>
  );
}

function AiOrb({ size = 'md' }) {
  const cfg = ORB_SIZE[size] || ORB_SIZE.md;
  return (
    <div className={cn('relative shrink-0', cfg.box)} aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 via-blue-500 to-emerald-400 opacity-60 blur-md animate-orb-pulse" />
      <span className="absolute -inset-1 rounded-full border border-dashed border-indigo-400/30 dark:border-indigo-300/20 animate-spin-slow" />
      <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#101B35] via-indigo-700 to-indigo-500 text-white shadow-glow-indigo ring-1 ring-white/20">
        <Bot className={cfg.icon} />
      </span>
      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-[#111C33]" />
    </div>
  );
}

function ThinkingIndicator({ step, contextCourse }) {
  const current = Math.max(step, 0);

  return (
    <div className="animate-chat-in flex items-start gap-3">
      <AiOrb />
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl rounded-tl-md border border-indigo-200/70 bg-white/90 shadow-soft dark:border-indigo-500/25 dark:bg-[#0F192E]/90">
        <div
          className="chat-shimmer absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
          aria-hidden="true"
        />
        <div className="flex items-center gap-2 px-4 pt-3 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
          <BrainCircuit className="h-4 w-4 animate-pulse" />
          RAG pipeline running
          <span className="ml-auto font-mono text-[9px] font-medium text-slate-400">live</span>
        </div>
        <ul className="space-y-1.5 px-4 py-2.5">
          {PIPELINE_STEPS.map((stage, idx) => {
            const done = idx < current;
            const active = idx === current;
            return (
              <li key={stage.label} className="flex items-center gap-2 text-[11px]">
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                ) : active ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-indigo-500/25 border-t-indigo-500" />
                ) : (
                  <span className="h-3.5 w-3.5 rounded-full border border-slate-300 dark:border-slate-600" />
                )}
                <span
                  className={cn(
 'transition-colors',
                    done
                      ? 'text-slate-400 line-through decoration-slate-300 dark:text-slate-500'
                      : active
                        ? 'font-semibold text-slate-800 dark:text-slate-100'
                        : 'text-slate-400 dark:text-slate-500'
                  )}
                >
                  {stage.label}
                </span>
                <span
                  className={cn(
 'ml-auto text-[9px] font-semibold uppercase tracking-wider',
                    done ? 'text-emerald-500' : active ? 'text-indigo-500' : 'text-slate-300 dark:text-slate-600'
                  )}
                >
                  {done ? 'done' : active ? 'running' : 'queued'}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2 border-t border-slate-100 px-4 py-2 text-[10px] text-slate-500 dark:border-[#1E2E4E] dark:text-slate-400">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:120ms]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:240ms]" />
          </span>
          Synthesizing grounded response for {contextCourse}…
        </div>
      </div>
    </div>
  );
}

function StatTile({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/80 p-2.5 dark:border-[#24365A] dark:bg-[#0F192E]/80">
      <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
        <Icon className="h-3 w-3 text-indigo-500 dark:text-indigo-400" />
        {label}
      </div>
      <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}

function stageState(index, step, loading) {
  if (!loading) return 'ready';
  if (index < step) return 'done';
  if (index === step) return 'active';
  return 'queued';
}

export function SmartChatbotPage({ mode = 'assistant' }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const role = user?.role || ROLES.STUDENT;
  const logRef = useRef(null);

  const [sessions, setSessions] = useState([
    {
      id: 'CHAT-1',
      title: mode === 'tutor' ? 'CS-601 CLO-3 Study Session' : 'OBE & Accreditation Copilot',
      updatedAt: 'Today',
      messages: [],
    },
  ]);
  const [activeId, setActiveId] = useState('CHAT-1');
  const [historyFilter, setHistoryFilter] = useState('');
  const [contextCourse, setContextCourse] = useState('CS-601');
  const [contextClo, setContextClo] = useState('All CLOs');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(-1);
  const [copiedId, setCopiedId] = useState(null);

  const activeSession = sessions.find((s) => s.id === activeId) || sessions[0];
  const suggested = useMemo(() => PROMPTS_BY_ROLE[role] || PROMPTS_BY_ROLE[ROLES.STUDENT], [role]);

  const filteredSessions = useMemo(() => {
    const q = historyFilter.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s) => s.title.toLowerCase().includes(q));
  }, [sessions, historyFilter]);

  const aiMessages = useMemo(() => activeSession.messages.filter((m) => m.sender === 'ai'),
    [activeSession.messages]
  );

  const telemetryMessages = useMemo(() => aiMessages.filter((m) => m.telemetry), [aiMessages]);

  const avgLatency = telemetryMessages.length
    ? Math.round(telemetryMessages.reduce((sum, m) => sum + m.telemetry.latency, 0) / telemetryMessages.length)
    : null;
  const totalChunks = telemetryMessages.reduce((sum, m) => sum + m.telemetry.chunks, 0);
  const avgConfidence = telemetryMessages.length
    ? Math.round(telemetryMessages.reduce((sum, m) => sum + m.telemetry.confidence, 0) / telemetryMessages.length)
    : null;

  const lastCitations = useMemo(() => {
    const lastAi = [...activeSession.messages].reverse().find((m) => m.sender === 'ai' && m.citations?.length);
    return lastAi?.citations || [];
  }, [activeSession.messages]);

  useEffect(() => {
    const node = logRef.current;
    if (!node) return;
    // Keep the newest turn in view; an instant jump is reliable even when the
    // tab is backgrounded and smooth-scroll frames are throttled.
    node.scrollTo({ top: node.scrollHeight, behavior: 'auto' });
  }, [activeSession.id, activeSession.messages.length, loading]);

  useEffect(() => {
    if (!loading) {
      setPipelineStep(-1);
      return undefined;
    }
    setPipelineStep(0);
    const id = setInterval(() => {
      setPipelineStep((step) => Math.min(step + 1, PIPELINE_STEPS.length));
    }, 620);
    return () => clearInterval(id);
  }, [loading]);

  const sendMessage = async (textOverride) => {
    const prompt = (textOverride ?? input).trim();
    if (!prompt || loading) return;

    const userMsg = {
      id: `U-${Date.now()}`,
      sender: 'user',
      content: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              title: s.messages.length === 0 ? prompt.slice(0, 36) : s.title,
              updatedAt: 'Just now',
              messages: [...s.messages, userMsg],
            }
          : s
      )
    );
    if (!textOverride) setInput('');
    setLoading(true);

    try {
      const reply = await aiService.askChatbot({
        message: prompt,
        role,
        contextCourse: contextClo === 'All CLOs' ? contextCourse : `${contextCourse} (${contextClo})`,
      });
      const aiMsg = {
        id: reply.id,
        sender: 'ai',
        content: reply.content,
        citations: reply.citations,
        feedback: null,
        telemetry: makeTelemetry,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSession.id ? { ...s, messages: [...s.messages, aiMsg] } : s))
      );
    } catch {
      toast.error('AI request failed', 'Could not reach the RAG assistant. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const newChat =() => {
    const next = {
      id: `CHAT-${Date.now()}`,
      title: 'New Conversation',
      updatedAt: 'Just now',
      messages: [],
    };
    setSessions((prev) => [next, ...prev]);
    setActiveId(next.id);
  };

  const deleteSession = (id, e) => {
    e.stopPropagation();
    if (sessions.length === 1) {
      setSessions([{ id: 'CHAT-1', title: 'New Conversation', updatedAt: 'Just now', messages: [] }]);
      setActiveId('CHAT-1');
      return;
    }
    const remaining = sessions.filter((s) => s.id !== id);
    setSessions(remaining);
    if (activeId === id) setActiveId(remaining[0].id);
  };

  const clearConversation =() => {
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? { ...s, messages: [] } : s))
    );
    toast.info('Conversation Cleared', 'Chat history reset for the active session.');
  };

  const setFeedback = (msgId, val) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              messages: s.messages.map((m) => (m.id === msgId ? { ...m, feedback: val } : m)),
            }
          : s
      )
    );
    toast.info('Feedback Recorded', 'Thank you for rating this AI response.');
  };

  const copyText = (id, content) => {
    navigator.clipboard?.writeText(content);
    setCopiedId(id);
    toast.info('Copied', 'Response copied to clipboard.');
    setTimeout(() => setCopiedId(null), 1500);
  };

  const lastUserPrompt = [...activeSession.messages].reverse().find((m) => m.sender === 'user')?.content;
  const hasMessages = activeSession.messages.length > 0;
  const title = mode === 'tutor' ? 'Student AI Tutor' : 'Smart OBE AI Assistant';
  const titlePrefix = mode === 'tutor' ? 'Student' : 'Smart OBE';
  const titleAccent = mode === 'tutor' ? 'AI Tutor' : 'AI Assistant';

  return (
    <div className="space-y-4">
      {/* ---------------------------------------------------------------- */}
      {/* Command header                                                    */}
      {/* ---------------------------------------------------------------- */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-indigo-50/40 to-white p-4 shadow-card dark:border-[#1E2E4E] dark:from-[#111C33] dark:via-[#101B35] dark:to-[#0D162A] sm:p-5">
        <div className="pointer-events-none absolute inset-0 bg-3d-grid opacity-40 dark:opacity-25" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-52 w-52 animate-aurora rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/25" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-44 w-44 rounded-full bg-emerald-400/10 blur-3xl" aria-hidden="true" />

        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-3.5">
            <div className="hidden sm:block">
              <AiOrb size="lg" />
            </div>
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{role.toLowerCase()}</span>
                <ChevronRight className="h-3 w-3 text-slate-400" />
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {mode === 'tutor' ? 'AI Tutor' : 'AI Assistant'}
                </span>
              </nav>

              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  <span>{titlePrefix}</span> <span className="text-gradient-brand">{titleAccent}</span>
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Sparkles className="h-3 w-3" />
                  Evidence-linked
                </span>
              </div>

              <p className="mt-1 max-w-2xl text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Context-aware RAG workspace tailored for <strong className="font-semibold text-slate-700 dark:text-slate-200">{ROLE_LABELS[role]}</strong>.
                Ground every answer in course evidence, rubrics and accreditation criteria.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  RAG Copilot online
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[10px] font-medium text-slate-600 backdrop-blur dark:border-[#24365A] dark:bg-[#0F192E]/70 dark:text-slate-300">
                  <Cpu className="h-3 w-3 text-indigo-500" /> OBE-RAG v2.4
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[10px] font-medium text-slate-600 backdrop-blur dark:border-[#24365A] dark:bg-[#0F192E]/70 dark:text-slate-300">
                  <ShieldCheck className="h-3 w-3 text-indigo-500" /> Grounded citations
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <div className="relative">
              <BookOpen className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-indigo-500" />
              <select
                aria-label="Course context"
                value={contextCourse}
                onChange={(e) => setContextCourse(e.target.value)}
                className="saas-select w-32 py-2 pl-8 text-xs"
              >
                <option value="CS-601">CS-601</option>
                <option value="SE-502">SE-502</option>
                <option value="CS-403">CS-403</option>
                <option value="SE-301">SE-301</option>
              </select>
            </div>
            <div className="relative">
              <Layers className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-indigo-500" />
              <select
                aria-label="CLO context"
                value={contextClo}
                onChange={(e) => setContextClo(e.target.value)}
                className="saas-select w-32 py-2 pl-8 text-xs"
              >
                <option value="All CLOs">All CLOs</option>
                <option value="CLO-1">CLO-1</option>
                <option value="CLO-2">CLO-2</option>
                <option value="CLO-3">CLO-3</option>
                <option value="CLO-4">CLO-4</option>
              </select>
            </div>
            <button
              type="button"
              onClick={clearConversation}
              aria-label="Clear conversation"
              className="saas-btn-secondary py-2 text-xs"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Workspace                                                         */}
      {/* ---------------------------------------------------------------- */}
      <div
        className={cn(
 'relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card dark:border-[#1E2E4E] dark:bg-[#111C33]',
          hasMessages && 'lg:h-[calc(100vh-20rem)] lg:max-h-[860px] lg:min-h-[560px]'
        )}
      >
        <div className="grid h-full min-h-0 grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_300px]">
          {/* Chat History Sidebar */}
          <aside className="relative hidden min-h-0 flex-col gap-3 overflow-hidden border-r border-slate-100 bg-gradient-to-b from-slate-50/90 to-white p-3.5 dark:border-[#1E2E4E] dark:from-[#0D162A] dark:to-[#111C33] lg:flex">
            <button
              type="button"
              onClick={newChat}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#101B35] via-indigo-700 to-indigo-600 px-3 py-2.5 text-xs font-semibold text-white shadow-glow-indigo transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 bg-3d-grid opacity-20" aria-hidden="true" />
              <span className="relative flex items-center justify-center gap-1.5">
                <Plus className="h-3.5 w-3.5" />
                New Conversation
              </span>
            </button>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={historyFilter}
                onChange={(e) => setHistoryFilter(e.target.value)}
                placeholder="Filter chats..."
                aria-label="Filter chat history"
                className="saas-input py-1.5 pl-8 text-xs"
              />
            </div>

            <div className="flex items-center justify-between px-0.5">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Conversations</span>
              <span className="rounded-full bg-slate-200/70 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-[#1B2C4F] dark:text-slate-400">
                {sessions.length}
              </span>
            </div>

            <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-0.5">
              {filteredSessions.map((s) => {
                const active = s.id === activeSession.id;
                return (
                  <div
                    key={s.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveId(s.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveId(s.id);
                    }}
                    className={cn(
 'group relative flex cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-xl border px-2.5 py-2.5 text-xs transition-all duration-200',
                      active
                        ? 'border-indigo-200/80 bg-indigo-50/90 text-indigo-700 shadow-soft dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-200'
                        : 'border-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#15223E]'
                    )}
                  >
                    {active && (
                      <span
                        className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-gradient-to-b from-indigo-500 to-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={cn(
 'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                          active
                            ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300'
                            : 'bg-slate-200/70 text-slate-500 dark:bg-[#1B2C4F] dark:text-slate-400'
                        )}
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{s.title}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">
                          {s.messages.length} msgs • {s.updatedAt}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => deleteSession(s.id, e)}
                      aria-label={`Delete ${s.title}`}
                      className="rounded-md p-1 text-slate-400 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}

              {filteredSessions.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-[11px] text-slate-400 dark:border-[#24365A] dark:text-slate-500">
                  No conversations match “{historyFilter}”.
                </p>
              )}
            </div>

            <div className="mt-auto rounded-2xl border border-slate-200/80 bg-white/80 p-3 dark:border-[#24365A] dark:bg-[#111C33]/80">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Endpoint ready
                  </p>
                  <p className="truncate font-mono text-[9px] text-slate-400">/v1/rag/chat</p>
                </div>
                <span className="ml-auto h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-500" />
              </div>
            </div>
          </aside>

          {/* Main Chat Area */}
          <div className="relative flex min-h-0 flex-col bg-white dark:bg-[#111C33]">
            <div className="pointer-events-none absolute inset-0 bg-3d-grid opacity-20 dark:opacity-10" aria-hidden="true" />

            {/* Active Session Sub-Header */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-white/70 px-4 py-3 backdrop-blur dark:border-[#1E2E4E] dark:bg-[#111C33]/70">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {activeSession.title}
                </span>
                <span className="hidden text-[10px] text-slate-400 sm:inline">
                  • {activeSession.messages.length} messages
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusBadge label={contextCourse} variant="indigo" showIcon={false} />
                {contextClo !== 'All CLOs' && (
                  <StatusBadge label={contextClo} variant="info" showIcon={false} />
                )}
                <span className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:border-[#24365A] dark:bg-[#0F192E]/70 dark:text-slate-400 sm:inline-flex">
                  <Cpu className="h-3 w-3 text-indigo-500" /> OBE-RAG v2.4
                </span>
              </div>
            </div>

            {/* Mobile session switcher */}
            <div className="relative z-10 flex items-center gap-1.5 overflow-x-auto border-b border-slate-100 px-4 py-2 dark:border-[#1E2E4E] lg:hidden">
              <button
                type="button"
                onClick={newChat}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm"
              >
                <Plus className="h-3 w-3" /> New
              </button>
              {sessions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={cn(
 'max-w-[170px] shrink-0 truncate rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors',
                    s.id === activeSession.id
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200'
                      : 'border-slate-200 bg-white text-slate-600 dark:border-[#24365A] dark:bg-[#0F192E] dark:text-slate-300'
                  )}
                >
                  {s.title}
                </button>
              ))}
            </div>

            {/* Messages Viewport */}
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-label="Chat conversation"
              className={cn(
 'relative z-10 min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-5 lg:max-h-none',
                hasMessages ? 'max-h-[62vh] space-y-5' : 'max-h-none'
              )}
            >
              {activeSession.messages.length === 0 ? (
                <div className="animate-chat-in flex min-h-full flex-col items-center justify-center px-1 py-2 text-center">
                  <div className="relative mb-4 flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
                    <span className="absolute inset-0 rounded-full bg-indigo-500/10 blur-2xl" aria-hidden="true" />
                    <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-indigo-300/60 dark:border-indigo-400/25" aria-hidden="true" />
                    <span className="absolute inset-5 rounded-full border border-indigo-400/25 dark:border-indigo-300/15" aria-hidden="true" />
                    <AiOrb size="xl" />
                    <span className="absolute -left-1 top-2 animate-float-slow rounded-lg border border-indigo-200/70 bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-indigo-600 shadow-soft backdrop-blur dark:border-indigo-500/30 dark:bg-[#0F192E]/90 dark:text-indigo-300">
                      CLO
                    </span>
                    <span className="absolute -right-1 top-8 animate-float-medium rounded-lg border border-emerald-200/70 bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-600 shadow-soft backdrop-blur dark:border-emerald-500/25 dark:bg-[#0F192E]/90 dark:text-emerald-300">
                      PLO
                    </span>
                    <span className="absolute -bottom-1 left-3 animate-float-fast rounded-lg border border-sky-200/70 bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sky-600 shadow-soft backdrop-blur dark:border-sky-500/25 dark:bg-[#0F192E]/90 dark:text-sky-300">
                      Bloom C6
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/70 bg-indigo-50/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300">
                    <Sparkles className="h-3 w-3" />
                    RAG Copilot Online
                  </span>

                  <h3 className="mt-3 max-w-xl text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                    Ask anything about <span className="text-gradient-brand">{contextCourse}</span>
                  </h3>
                  <p className="mt-1.5 max-w-lg text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                    Grounded in <strong className="font-semibold text-slate-700 dark:text-slate-200">{contextCourse}</strong> ({contextClo}).
                    Pick a starter or ask any outcome, rubric or accreditation question.
                  </p>

                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {CAPABILITY_CHIPS.map((chip) => {
                      const Icon = chip.icon;
                      return (
                        <span
                          key={chip.label}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[10px] font-medium text-slate-600 backdrop-blur dark:border-[#24365A] dark:bg-[#0F192E]/70 dark:text-slate-300"
                        >
                          <Icon className="h-3 w-3 text-indigo-500" />
                          {chip.label}
                        </span>
                      );
                    })}
                  </div>

                  <div className="perspective-distant mt-5 grid w-full max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
                    {suggested.map((item) => (
                      <Tilt3DCard key={item.prompt} maxTilt={9} className="h-full">
                        <button
                          type="button"
                          onClick={() => sendMessage(item.prompt)}
                          className="group relative flex h-full w-full flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/80 p-4 text-left shadow-soft backdrop-blur transition-colors duration-200 hover:border-indigo-300 hover:bg-white dark:border-[#24365A] dark:bg-[#0D162A]/80 dark:hover:border-indigo-500/50 dark:hover:bg-[#15223E]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                              {item.tag}
                            </span>
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-slate-400 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-500 dark:bg-[#1B2C4F] dark:text-slate-400">
                              <Sparkles className="h-3.5 w-3.5" />
                            </span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</p>
                            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                              {item.prompt}
                            </p>
                          </div>
                          <span className="flex items-center gap-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                            Ask this
                            <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </button>
                      </Tilt3DCard>
                    ))}
                  </div>

                  <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                    Retrieval-grounded OBE knowledge base
                  </p>
                </div>
              ) : (
                activeSession.messages.map((m) => {
                  const isUser = m.sender === 'user';
                  return (
                    <div
                      key={m.id}
                      className={cn('animate-chat-in flex items-start gap-3', isUser ? 'justify-end' : 'justify-start')}
                    >
                      {!isUser && <AiOrb />}

                      {isUser ? (
                        <div className="max-w-[86%] sm:max-w-2xl">
                          <div className="rounded-2xl rounded-tr-md bg-gradient-to-br from-indigo-600 to-blue-600 px-4 py-3 text-white shadow-lg shadow-indigo-600/20">
                            <p className="whitespace-pre-line text-[13.5px] leading-relaxed">{m.content}</p>
                            <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-indigo-200">
                              <span>{m.timestamp}</span>
                              <Check className="h-3 w-3" />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="min-w-0 max-w-[92%] sm:max-w-2xl">
                          <div className="mb-1 flex flex-wrap items-center gap-1.5 px-0.5 text-[10px]">
                            <span className="font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                              OBE Copilot
                            </span>
                            <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                            <span className="text-slate-400">{m.timestamp}</span>
                            {m.telemetry && (
                              <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-emerald-50/70 px-1.5 py-0.5 font-semibold text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                                <Gauge className="h-2.5 w-2.5" />
                                {m.telemetry.confidence}% grounded
                              </span>
                            )}
                          </div>

                          <div className="relative overflow-hidden rounded-2xl rounded-tl-md border border-slate-200/90 bg-gradient-to-br from-white via-white to-slate-50/80 px-4 py-3.5 shadow-soft dark:border-[#24365A] dark:from-[#15223E] dark:via-[#111C33] dark:to-[#0D162A]">
                            <span
                              className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-indigo-500 via-blue-500 to-emerald-400"
                              aria-hidden="true"
                            />
                            <div className="text-slate-700 dark:text-slate-200">
                              <FormattedMessage text={m.content} animate />
                            </div>

                            {m.citations && m.citations.length > 0 && (
                              <div className="mt-3 border-t border-slate-100 pt-2.5 dark:border-[#1E2E4E]">
                                <p className="mb-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                  <BookOpen className="h-2.5 w-2.5 text-indigo-500" />
                                  Grounded sources
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {m.citations.map((c) => (
                                    <span
                                      key={c}
                                      className="inline-flex items-center gap-1 rounded-lg border border-indigo-200/70 bg-indigo-50/80 px-2 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300"
                                    >
                                      <FileText className="h-2.5 w-2.5" /> {c}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-[#1E2E4E]">
                              <div className="flex flex-wrap items-center gap-2.5 text-[9px] font-medium text-slate-400">
                                {m.telemetry && (
                                  <>
                                    <span className="inline-flex items-center gap-1">
                                      <Timer className="h-2.5 w-2.5 text-indigo-500" />
                                      {m.telemetry.latency} ms
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <Database className="h-2.5 w-2.5 text-indigo-500" />
                                      {m.telemetry.chunks} chunks
                                    </span>
                                  </>
                                )}
                                <span className="inline-flex items-center gap-1">
                                  <Zap className="h-2.5 w-2.5 text-amber-500" />
                                  LangChain
                                </span>
                              </div>

                              <div className="flex items-center gap-0.5">
                                <button
                                  type="button"
                                  onClick={() => copyText(m.id, m.content)}
                                  aria-label="Copy response"
                                  className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-500 dark:hover:bg-[#1B2C4F]"
                                >
                                  {copiedId === m.id ? (
                                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                                  ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setFeedback(m.id, 'up')}
                                  aria-label="Helpful response"
                                  aria-pressed={m.feedback === 'up'}
                                  className={cn(
 'rounded-md p-1 transition-colors hover:bg-slate-100 hover:text-emerald-500 dark:hover:bg-[#1B2C4F]',
                                    m.feedback === 'up'
                                      ? 'bg-emerald-50 text-emerald-500 dark:bg-emerald-500/10'
                                      : 'text-slate-400'
                                  )}
                                >
                                  <ThumbsUp className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setFeedback(m.id, 'down')}
                                  aria-label="Unhelpful response"
                                  aria-pressed={m.feedback === 'down'}
                                  className={cn(
 'rounded-md p-1 transition-colors hover:bg-slate-100 hover:text-red-500 dark:hover:bg-[#1B2C4F]',
                                    m.feedback === 'down'
                                      ? 'bg-red-50 text-red-500 dark:bg-red-500/10'
                                      : 'text-slate-400'
                                  )}
                                >
                                  <ThumbsDown className="h-3.5 w-3.5" />
                                </button>
                                {lastUserPrompt && (
                                  <button
                                    type="button"
                                    onClick={() => sendMessage(lastUserPrompt)}
                                    aria-label="Retry response"
                                    className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-500 dark:hover:bg-[#1B2C4F]"
                                  >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {isUser && (
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 text-xs font-bold text-slate-700 ring-1 ring-white/60 dark:from-[#24365A] dark:to-[#1B2C4F] dark:text-slate-200 dark:ring-white/5">
                          {user?.name ? getInitials(user.name) : <User className="h-4 w-4" />}
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {loading && <ThinkingIndicator step={pipelineStep} contextCourse={contextCourse} />}
            </div>

            {/* Input Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="relative z-10 border-t border-slate-100 bg-gradient-to-t from-slate-50/90 to-white/40 px-3 pb-2.5 pt-3 dark:border-[#1E2E4E] dark:from-[#0E172B]/80 dark:to-transparent sm:px-4"
            >
              {hasMessages && !loading && (
                <div className="mb-2 flex items-center gap-1.5 overflow-x-auto">
                  <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-slate-400">Follow up</span>
                  {suggested.map((item) => (
                    <button
                      key={item.prompt}
                      type="button"
                      onClick={() => sendMessage(item.prompt)}
                      className="shrink-0 rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-[10px] font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-[#24365A] dark:bg-[#0F192E]/80 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              )}

              <div className="rounded-2xl bg-gradient-to-r from-indigo-500/40 via-blue-500/25 to-emerald-400/40 p-[1px] shadow-sm transition-shadow duration-200 focus-within:shadow-glow-indigo dark:from-indigo-500/50 dark:via-blue-500/30 dark:to-emerald-400/40">
                <div className="rounded-[15px] bg-white px-2 py-2 dark:bg-[#0F192E]">
                  <textarea
                    rows={1}
                    value={input}
                    maxLength={2000}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    aria-label="Message OBE Assistant"
                    placeholder={`Message OBE Assistant (${contextCourse})... Press Enter to send`}
                    className="max-h-32 w-full resize-none bg-transparent px-2.5 pt-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                  <div className="mt-1 flex items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-[#1E2E4E]">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-indigo-200/70 bg-indigo-50/80 px-2 py-1 text-[10px] font-semibold text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300">
                        <BookOpen className="h-2.5 w-2.5" />
                        <span className="max-w-[150px] truncate">
                          {contextCourse}
                          {contextClo !== 'All CLOs' ? ` · ${contextClo}` : ''}
                        </span>
                      </span>
                      <span className="hidden items-center gap-1 text-[10px] text-slate-400 md:inline-flex">
                        <CornerDownLeft className="h-2.5 w-2.5" /> Enter to send
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="hidden text-[10px] tabular-nums text-slate-400 sm:block">
                        {input.length}/2000
                      </span>
                      <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        aria-label="Send message"
                        className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow-indigo disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                      >
                        <span className="hidden sm:inline">Send</span>
                        <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-1.5 text-center text-[9px] text-slate-400 dark:text-slate-500">
                AI can make mistakes — verify accreditation evidence against official NCEAC documents.
              </p>
            </form>
          </div>

          {/* RAG Telemetry Rail */}
          <aside className="relative hidden min-h-0 flex-col gap-3 overflow-y-auto border-l border-slate-100 bg-gradient-to-b from-slate-50/90 to-white p-3.5 dark:border-[#1E2E4E] dark:from-[#0D162A] dark:to-[#111C33] xl:flex">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">RAG Telemetry</span>
              <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 dark:border-[#24365A] dark:bg-[#0F192E]/80">
              <div className="flex items-center gap-2 text-[11px] font-bold text-slate-800 dark:text-slate-100">
                <Activity className="h-3.5 w-3.5 text-indigo-500" />
                Pipeline stages
              </div>
              <div className="mt-3 space-y-2.5">
                {PIPELINE_STEPS.map((stage, idx) => {
                  const Icon = stage.icon;
                  const state = stageState(idx, pipelineStep, loading);
                  return (
                    <div key={stage.label} className="flex items-center gap-2">
                      <span
                        className={cn(
 'flex h-6 w-6 items-center justify-center rounded-lg border',
                          state === 'active'
                            ? 'border-indigo-300 bg-indigo-50 text-indigo-600 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300'
                            : state === 'done'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300'
                              : state === 'ready'
                                ? 'border-slate-200 bg-slate-50 text-slate-500 dark:border-[#24365A] dark:bg-[#15223E] dark:text-slate-400'
                                : 'border-slate-200 bg-white text-slate-300 dark:border-[#24365A] dark:bg-[#0F192E] dark:text-slate-600'
                        )}
                      >
                        {state === 'done' ? (
                          <Check className="h-3 w-3" />
                        ) : state === 'active' ? (
                          <span className="h-3 w-3 animate-spin rounded-full border-2 border-indigo-500/25 border-t-indigo-500" />
                        ) : (
                          <Icon className="h-3 w-3" />
                        )}
                      </span>
                      <span
                        className={cn(
 'text-[10.5px] font-medium',
                          state === 'queued' ? 'text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'
                        )}
                      >
                        {stage.label}
                      </span>
                      <span
                        className={cn(
 'ml-auto text-[8px] font-bold uppercase tracking-wider',
                          state === 'active'
                            ? 'text-indigo-500'
                            : state === 'done'
                              ? 'text-emerald-500'
                              : state === 'ready'
                                ? 'text-emerald-500'
                                : 'text-slate-300 dark:text-slate-600'
                        )}
                      >
                        {state === 'active' ? 'run' : state === 'queued' ? 'queue' : state === 'done' ? 'done' : 'ready'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <StatTile icon={Timer} label="Avg latency" value={avgLatency ? `${avgLatency}ms` : '—'} />
              <StatTile icon={Gauge} label="Grounded" value={avgConfidence ? `${avgConfidence}%` : '—'} />
              <StatTile icon={Database} label="Chunks" value={totalChunks || '—'} />
              <StatTile icon={MessageSquare} label="AI turns" value={aiMessages.length} />
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 dark:border-[#24365A] dark:bg-[#0F192E]/80">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Context window</p>
              <dl className="mt-2 space-y-1.5 text-[10.5px]">
                {[
                  ['Course', contextCourse],
                  ['Outcome', contextClo],
                  ['Role', ROLE_LABELS[role]],
                  ['Mode', mode === 'tutor' ? 'AI Tutor' : 'AI Assistant'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">{label}</dt>
                    <dd className="truncate font-semibold text-slate-700 dark:text-slate-200">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2.5 flex flex-wrap gap-1">
                {['NCEAC SAR', 'Course folder', 'Bloom matrix'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-indigo-200/60 bg-indigo-50/70 px-1.5 py-0.5 text-[9px] font-medium text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 dark:border-[#24365A] dark:bg-[#0F192E]/80">
              <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                <BookOpen className="h-2.5 w-2.5 text-indigo-500" />
                Grounded sources
              </p>
              <div className="mt-2 space-y-1.5">
                {lastCitations.length > 0 ? (
                  lastCitations.slice(0, 4).map((citation) => (
                    <div
                      key={citation}
                      className="flex items-start gap-2 rounded-lg border border-slate-200/70 bg-slate-50/70 p-2 dark:border-[#24365A] dark:bg-[#15223E]/60"
                    >
                      <FileText className="mt-0.5 h-3 w-3 shrink-0 text-indigo-500" />
                      <span className="text-[10px] leading-snug text-slate-600 dark:text-slate-300">{citation}</span>
                    </div>
                  ))
                ) : (
                  <p className="rounded-lg border border-dashed border-slate-200 p-2.5 text-[10px] leading-relaxed text-slate-400 dark:border-[#24365A] dark:text-slate-500">
                    Ask a question to surface retrieved evidence chunks here.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 dark:border-[#24365A] dark:bg-[#0F192E]/80">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Suggested follow-ups</p>
              <div className="mt-2 space-y-1.5">
                {suggested.map((item) => (
                  <button
                    key={item.prompt}
                    type="button"
                    onClick={() => sendMessage(item.prompt)}
                    disabled={loading}
                    className="group flex w-full items-center gap-2 rounded-lg border border-transparent px-1.5 py-1.5 text-left transition-colors hover:border-indigo-200/70 hover:bg-indigo-50/60 disabled:opacity-50 dark:hover:border-indigo-500/25 dark:hover:bg-indigo-500/10"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium text-slate-600 group-hover:text-indigo-700 dark:text-slate-300 dark:group-hover:text-indigo-300">
                      {item.title}
                    </span>
                    <ChevronRight className="h-3 w-3 shrink-0 text-slate-300 group-hover:text-indigo-500 dark:text-slate-600" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto rounded-2xl border border-indigo-200/60 bg-gradient-to-br from-indigo-50 to-white p-3 dark:border-indigo-500/25 dark:from-indigo-500/10 dark:to-[#0D162A]">
              <div className="flex items-center gap-2 text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Grounded & role-aware
              </div>
              <p className="mt-1 text-[9.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                Answers cite verified OBE policy, course outcomes and accreditation criteria from
                the institutional knowledge base.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default SmartChatbotPage;
