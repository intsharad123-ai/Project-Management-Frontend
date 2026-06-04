export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const AUTH_ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
};

export const PROJECT_ROUTES = {
  LIST: '/dashboard',
  CREATE: '/projects/new',
  DETAIL: (id) => `/projects/${id}`,
  EDIT: (id) => `/projects/${id}/edit`,
};

export const STORAGE_KEYS = {
  TOKEN: 'authToken',
  USER: 'authUser',
};

export const PROJECT_STATUS = {
  ACTIVE: 'active',
  ON_HOLD: 'on-hold',
  COMPLETED: 'completed',
  ARCHIVED: 'archived',
};

export const PROJECT_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
};

export const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'on-hold', label: 'On Hold' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived' },
];

export const STATUS_FORM_OPTIONS = STATUS_OPTIONS.filter((o) => o.value);

export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

// ── Task Constants ────────────────────────────────────────────
export const TASK_STATUS = {
  TODO:        'To Do',
  IN_PROGRESS: 'In Progress',
  COMPLETED:   'Completed',
};

export const TASK_ROUTES = {
  /** Tasks live inside the project detail page */
  IN_PROJECT: (projectId) => `/projects/${projectId}#tasks`,
};
