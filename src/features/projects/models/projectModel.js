/**
 * Project Model — data helpers and display constants
 */

export const STATUS_STYLES = {
  active: 'bg-emerald-100 text-emerald-800',
  'on-hold': 'bg-amber-100 text-amber-800',
  completed: 'bg-blue-100 text-blue-800',
  archived: 'bg-gray-100 text-gray-700',
};

export const PRIORITY_STYLES = {
  low: 'bg-slate-100 text-slate-700',
  medium: 'bg-indigo-100 text-indigo-800',
  high: 'bg-orange-100 text-orange-800',
  critical: 'bg-red-100 text-red-800',
};

export const projectModel = {
  getId(project) {
    if (!project) return '';
    const id = project._id ?? project.id;
    if (id == null || id === '') return '';
    if (typeof id === 'object') {
      if (typeof id.toString === 'function' && id.toString() !== '[object Object]') {
        return id.toString();
      }
      if (id.$oid) return String(id.$oid);
    }
    return String(id);
  },

  formatStatus(status) {
    if (!status || typeof status !== 'string') return '';
    return status
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  },

  formatPriority(priority) {
    if (!priority) return '';
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  },

  formatDate(date) {
    if (!date) return '—';
    return new Date(date).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  },

  parseTagsInput(input) {
    if (!input || !input.trim()) return [];
    return input
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 10);
  },

  tagsToInput(tags) {
    if (!Array.isArray(tags)) return '';
    return tags.join(', ');
  },

  toFormValues(project) {
    return {
      title: project?.title || '',
      description: project?.description || '',
      status: project?.status || 'active',
      priority: project?.priority || 'medium',
      dueDate: project?.dueDate
        ? new Date(project.dueDate).toISOString().split('T')[0]
        : '',
      tags: projectModel.tagsToInput(project?.tags),
    };
  },

  buildPayload(form, { isUpdate = false } = {}) {
    const payload = {
      title: form.title.trim(),
      description: form.description?.trim() || '',
      status: form.status,
      priority: form.priority,
      tags: projectModel.parseTagsInput(form.tags),
    };

    if (form.dueDate) {
      payload.dueDate = form.dueDate;
    } else if (isUpdate) {
      payload.dueDate = null;
    }

    return payload;
  },

  normalizeStats(raw) {
    const byStatus = {};
    const byPriority = {};

    (raw?.byStatus || []).forEach((item) => {
      byStatus[item._id] = item.count;
    });

    (raw?.byPriority || []).forEach((item) => {
      byPriority[item._id] = item.count;
    });

    return {
      totalProjects: raw?.totalProjects ?? 0,
      byStatus,
      byPriority,
    };
  },
};
