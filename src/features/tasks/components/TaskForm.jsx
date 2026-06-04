import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { TASK_STATUSES } from '../models/taskModel';

/**
 * TaskForm
 * Used for both creating and editing tasks.
 * Props:
 *   initialValues   — pre-fill form for edit mode
 *   onSubmit(values) — called with { title, description, status }
 *   onCancel()       — called when user dismisses form
 *   loading          — disables submit button during API call
 *   error            — displays server/validation error
 *   submitLabel      — button label (default: 'Save Task')
 */
export const TaskForm = ({
  initialValues = { title: '', description: '', status: 'To Do' },
  onSubmit,
  onCancel,
  loading = false,
  error = null,
  submitLabel = 'Save Task',
}) => {
  const [form, setForm] = useState(initialValues);
  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setLocalError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setLocalError('Task title is required.');
      return;
    }
    onSubmit(form);
  };

  const displayError = error || localError;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error Banner */}
      {displayError && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span className="flex-1">{displayError}</span>
        </div>
      )}

      {/* Title */}
      <div>
        <label
          htmlFor="task-title"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="task-title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Create Login API"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="task-description"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Description
        </label>
        <textarea
          id="task-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Describe the task in detail..."
          className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      {/* Status */}
      <div>
        <label
          htmlFor="task-status"
          className="mb-1.5 block text-sm font-medium text-gray-700"
        >
          Status
        </label>
        <select
          id="task-status"
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        >
          {TASK_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
        >
          <FaTimes className="h-3.5 w-3.5" />
          Cancel
        </button>
      </div>
    </form>
  );
};
