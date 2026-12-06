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
