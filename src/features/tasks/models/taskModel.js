/**
 * Task Model — data helpers and display constants
 * Mirrors the backend status enum exactly.
 */

// ─── Status Constants ─────────────────────────────────────────
export const TASK_STATUSES = ['To Do', 'In Progress', 'Completed'];

export const TASK_STATUS_OPTIONS = [
  { value: '',            label: 'All Statuses' },
  { value: 'To Do',       label: 'To Do' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed',   label: 'Completed' },
];

// Tailwind classes per status (badge styling)
export const TASK_STATUS_STYLES = {
  'To Do':       'bg-slate-100 text-slate-700 border-slate-200',
  'In Progress': 'bg-amber-100 text-amber-800 border-amber-200',
  'Completed':   'bg-emerald-100 text-emerald-800 border-emerald-200',
};

// ─── Task Model Helpers ───────────────────────────────────────
export const taskModel = {
  /** Extract string ID from task document */
  getId(task) {
    if (!task) return '';
    const id = task._id ?? task.id;
    if (id == null || id === '') return '';
    if (typeof id === 'object') return id.$oid ? String(id.$oid) : id.toString();
    return String(id);
  },

  /** Format ISO date to readable string */
  formatDate(date) {
    if (!date) return '—';
    return new Date(date).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  },

  /** Convert task document to controlled form values */
  toFormValues(task) {
    return {
      title:       task?.title       || '',
      description: task?.description || '',
      status:      task?.status      || 'To Do',
    };
  },

  /** Build clean payload for create/update API calls */
  buildPayload(form) {
    const payload = {
      title: form.title.trim(),
    };
    if (form.description?.trim()) {
      payload.description = form.description.trim();
    }
    if (form.status) {
      payload.status = form.status;
    }
    return payload;
  },
};
