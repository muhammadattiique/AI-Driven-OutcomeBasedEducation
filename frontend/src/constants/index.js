export const APP_NAME = import.meta.env.VITE_APP_NAME || 'OBE Intelligence';
export const APP_TAGLINE = 'Transforming Academic Outcomes Through Intelligent Analytics.';
export const UNIVERSITY_NAME = 'PMAS-Arid Agriculture University, Rawalpindi';

export const ROLES = {
  ADMIN: 'ADMIN',
  INSTRUCTOR: 'INSTRUCTOR',
  STUDENT: 'STUDENT',
};

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Admin / HOD',
  [ROLES.INSTRUCTOR]: 'Instructor / Faculty',
  [ROLES.STUDENT]: 'Student',
};

export const ROLE_HOME_ROUTES = {
  [ROLES.ADMIN]: '/admin/dashboard',
  [ROLES.INSTRUCTOR]: '/instructor/dashboard',
  [ROLES.STUDENT]: '/student/dashboard',
};

export const ROLE_ACCENTS = {
  [ROLES.ADMIN]: {
    key: 'admin',
    label: 'Admin',
    statAccent: 'violet',
    chartColor: '#7C3AED',
    gradient: 'from-violet-600 via-indigo-600 to-cyan-600',
    gradientSoft: 'from-violet-50 via-white to-cyan-50 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/10',
    hoverSoft: 'hover:from-violet-50 hover:to-cyan-50/70 dark:hover:from-violet-500/10 dark:hover:to-cyan-500/5',
    text: 'text-violet-700 dark:text-violet-300',
    textHover: 'hover:text-violet-600 dark:hover:text-violet-300',
    iconHover: 'group-hover:text-violet-500 dark:group-hover:text-violet-300',
    softBg: 'bg-violet-50 dark:bg-violet-500/15',
    border: 'border-violet-200/70 dark:border-violet-400/20',
    borderHover: 'hover:border-violet-300 dark:hover:border-violet-400/40',
    shadow: 'shadow-violet-600/30',
    ring: 'ring-violet-200 dark:ring-violet-400/20',
    bar: 'from-fuchsia-500 via-violet-500 to-cyan-400',
    pageGlowA: 'bg-violet-400/20 dark:bg-violet-500/20',
    pageGlowB: 'bg-cyan-300/20 dark:bg-cyan-400/15',
  },
  [ROLES.INSTRUCTOR]: {
    key: 'instructor',
    label: 'Faculty',
    statAccent: 'blue',
    chartColor: '#2563EB',
    gradient: 'from-blue-600 via-sky-500 to-cyan-500',
    gradientSoft: 'from-blue-50 via-white to-cyan-50 dark:from-blue-500/10 dark:via-transparent dark:to-cyan-500/10',
    hoverSoft: 'hover:from-blue-50 hover:to-cyan-50/70 dark:hover:from-blue-500/10 dark:hover:to-cyan-500/5',
    text: 'text-blue-700 dark:text-blue-300',
    textHover: 'hover:text-blue-600 dark:hover:text-blue-300',
    iconHover: 'group-hover:text-blue-500 dark:group-hover:text-blue-300',
    softBg: 'bg-blue-50 dark:bg-blue-500/15',
    border: 'border-blue-200/70 dark:border-blue-400/20',
    borderHover: 'hover:border-blue-300 dark:hover:border-blue-400/40',
    shadow: 'shadow-blue-600/30',
    ring: 'ring-blue-200 dark:ring-blue-400/20',
    bar: 'from-blue-500 via-sky-500 to-cyan-400',
    pageGlowA: 'bg-blue-400/20 dark:bg-blue-500/20',
    pageGlowB: 'bg-cyan-300/20 dark:bg-cyan-400/15',
  },
  [ROLES.STUDENT]: {
    key: 'student',
    label: 'Student',
    statAccent: 'emerald',
    chartColor: '#059669',
    gradient: 'from-emerald-600 via-teal-500 to-cyan-500',
    gradientSoft: 'from-emerald-50 via-white to-teal-50 dark:from-emerald-500/10 dark:via-transparent dark:to-teal-500/10',
    hoverSoft: 'hover:from-emerald-50 hover:to-teal-50/70 dark:hover:from-emerald-500/10 dark:hover:to-teal-500/5',
    text: 'text-emerald-700 dark:text-emerald-300',
    textHover: 'hover:text-emerald-600 dark:hover:text-emerald-300',
    iconHover: 'group-hover:text-emerald-500 dark:group-hover:text-emerald-300',
    softBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    border: 'border-emerald-200/70 dark:border-emerald-400/20',
    borderHover: 'hover:border-emerald-300 dark:hover:border-emerald-400/40',
    shadow: 'shadow-emerald-600/30',
    ring: 'ring-emerald-200 dark:ring-emerald-400/20',
    bar: 'from-emerald-500 via-teal-500 to-cyan-400',
    pageGlowA: 'bg-emerald-400/20 dark:bg-emerald-500/20',
    pageGlowB: 'bg-teal-300/20 dark:bg-teal-400/15',
  },
};

export const getRoleAccent = (role) => ROLE_ACCENTS[role] || ROLE_ACCENTS[ROLES.ADMIN];

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

export const BLOOMS_LEVELS = [
  {
    level: 'C1',
    name: 'Remember',
    color: '#64748B',
    bgClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    verbs: ['Define', 'List', 'Recall', 'Identify', 'State', 'Name'],
    description: 'Recall facts, terms, and basic concepts.',
  },
  {
    level: 'C2',
    name: 'Understand',
    color: '#3B82F6',
    bgClass: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    verbs: ['Explain', 'Summarize', 'Classify', 'Describe', 'Interpret', 'Compare'],
    description: 'Explain ideas, concepts, or relationships.',
  },
  {
    level: 'C3',
    name: 'Apply',
    color: '#10B981',
    bgClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    verbs: ['Implement', 'Execute', 'Solve', 'Demonstrate', 'Use', 'Construct'],
    description: 'Use information and methods in new situations.',
  },
  {
    level: 'C4',
    name: 'Analyze',
    color: '#F59E0B',
    bgClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    verbs: ['Analyze', 'Differentiate', 'Examine', 'Deconstruct', 'Investigate', 'Contrast'],
    description: 'Draw connections among ideas and examine structure.',
  },
  {
    level: 'C5',
    name: 'Evaluate',
    color: '#8B5CF6',
    bgClass: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    verbs: ['Evaluate', 'Critique', 'Justify', 'Assess', 'Validate', 'Appraise'],
    description: 'Justify a stand, architecture, or quality decision.',
  },
  {
    level: 'C6',
    name: 'Create',
    color: '#4F46E5',
    bgClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    verbs: ['Design', 'Architect', 'Develop', 'Formulate', 'Synthesize', 'Compose'],
    description: 'Produce new or original solutions and systems.',
  },
];

export const ATTAINMENT_THRESHOLDS = {
  EXCELLENT: 80,
  TARGET: 65,
  WARNING: 50,
};

export const RISK_LEVELS = {
  HIGH: 'High Risk',
  MODERATE: 'Moderate Risk',
  LOW: 'Low Risk',
};
