import { TASK_STATUS_STYLES } from '../models/taskModel';

/**
 * TaskStatusBadge
 * Renders a colored pill badge for a task's status.
 * Matches the backend enum: 'To Do' | 'In Progress' | 'Completed'
 */
export const TaskStatusBadge = ({ status }) => {
  const styles = TASK_STATUS_STYLES[status] || 'bg-gray-100 text-gray-600 border-gray-200';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles}`}
    >
      {status || '—'}
    </span>
  );
};
