import { FaTasks } from 'react-icons/fa';
import { TaskCard } from './TaskCard';
import { taskModel } from '../models/taskModel';

/**
 * TaskList
 * Renders a responsive grid of TaskCard components.
 * Shows an empty-state message when no tasks exist for the filter.
 *
 * Props:
 *   tasks[]         — array of task documents
 *   onEdit(task)    — passed down to TaskCard
 *   onDelete(task)  — passed down to TaskCard
 *   onStatusChange  — passed down to TaskCard
 *   statusLoading   — passed down to TaskCard
 *   filterStatus    — currently active status filter (for empty state message)
 */
export const TaskList = ({
  tasks = [],
  onEdit,
  onDelete,
  onStatusChange,
  statusLoading,
  filterStatus,
}) => {
  // ── Empty State ─────────────────────────────────────────────
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 py-14 text-center">
        <FaTasks className="mb-3 h-10 w-10 text-gray-300" />
        <p className="text-sm font-medium text-gray-500">
          {filterStatus
            ? `No "${filterStatus}" tasks found`
            : 'No tasks yet — add your first task above'}
        </p>
      </div>
    );
  }

  // ── Task Grid ───────────────────────────────────────────────
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={taskModel.getId(task)}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          statusLoading={statusLoading}
        />
      ))}
    </div>
  );
};
