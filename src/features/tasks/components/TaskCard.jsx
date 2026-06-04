import { useState } from 'react';
import { FaEdit, FaTrash, FaCheck, FaClock, FaHourglass } from 'react-icons/fa';
import { taskModel, TASK_STATUSES } from '../models/taskModel';
import { TaskStatusBadge } from './TaskStatusBadge';

/**
 * TaskCard
 * Displays a single task with:
 *   - Title, description, creation date
 *   - Status badge + quick status dropdown
 *   - Edit and Delete action buttons
 *
 * Props:
 *   task            — task document from API
 *   onEdit(task)    — opens edit modal
 *   onDelete(task)  — opens delete confirm modal
 *   onStatusChange(taskId, newStatus) — PATCH status immediately
 *   statusLoading   — disables status select during API call
 */
export const TaskCard = ({ task, onEdit, onDelete, onStatusChange, statusLoading }) => {
  const id = taskModel.getId(task);
  const [changing, setChanging] = useState(false);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    if (newStatus === task.status) return;
    setChanging(true);
    try {
      await onStatusChange(id, newStatus);
    } finally {
      setChanging(false);
    }
  };

  const statusIcon = {
    'To Do':       <FaClock       className="h-3.5 w-3.5 text-slate-500"   />,
    'In Progress': <FaHourglass   className="h-3.5 w-3.5 text-amber-500"   />,
    'Completed':   <FaCheck       className="h-3.5 w-3.5 text-emerald-500" />,
  }[task.status];

  return (
    <article className="group flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md">

      {/* ── Header row ── */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {statusIcon}
          <h4 className="truncate text-sm font-semibold text-gray-900">
            {task.title}
          </h4>
        </div>
        <TaskStatusBadge status={task.status} />
      </div>

      {/* ── Description ── */}
      {task.description && (
        <p className="line-clamp-2 text-xs text-gray-500 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* ── Footer row ── */}
      <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3">

        {/* Quick Status Change */}
        <select
          value={task.status}
          onChange={handleStatusChange}
          disabled={changing || statusLoading}
          aria-label="Change task status"
          className="rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-xs text-gray-700 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 disabled:opacity-50 cursor-pointer"
        >
          {TASK_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Meta */}
        <span className="text-xs text-gray-400 hidden sm:block">
          {taskModel.formatDate(task.createdAt)}
        </span>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(task)}
            title="Edit task"
            className="inline-flex items-center justify-center rounded-lg border border-indigo-200 p-1.5 text-indigo-600 transition hover:bg-indigo-50"
          >
            <FaEdit className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            title="Delete task"
            className="inline-flex items-center justify-center rounded-lg border border-red-200 p-1.5 text-red-500 transition hover:bg-red-50"
          >
            <FaTrash className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
