import { FaCheck, FaClock, FaHourglass, FaTasks } from 'react-icons/fa';
import { TaskCard } from './TaskCard';

/**
 * TaskBoard
 * Renders tasks in a Kanban board style with three columns:
 * - To Do
 * - In Progress
 * - Completed
 *
 * Props:
 *   tasks[]         — array of all task documents
 *   onEdit(task)    — passed down to TaskCard
 *   onDelete(task)  — passed down to TaskCard
 *   onStatusChange  — passed down to TaskCard
 *   statusLoading   — passed down to TaskCard
 */
export const TaskBoard = ({
  tasks = [],
  onEdit,
  onDelete,
  onStatusChange,
  statusLoading,
}) => {
  const columns = [
    {
      id: 'To Do',
      title: 'To Do',
      color: 'bg-slate-100/70 border-slate-200',
      text: 'text-slate-800',
      headerBg: 'bg-slate-200/80 text-slate-700',
      icon: <FaClock className="h-3.5 w-3.5 text-slate-500" />,
    },
    {
      id: 'In Progress',
      title: 'In Progress',
      color: 'bg-amber-50/60 border-amber-100',
      text: 'text-amber-900',
      headerBg: 'bg-amber-100/80 text-amber-800',
      icon: <FaHourglass className="h-3.5 w-3.5 text-amber-600" />,
    },
    {
      id: 'Completed',
      title: 'Completed',
      color: 'bg-emerald-50/60 border-emerald-100',
      text: 'text-emerald-900',
      headerBg: 'bg-emerald-100/80 text-emerald-800',
      icon: <FaCheck className="h-3.5 w-3.5 text-emerald-600" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);

        return (
          <div
            key={col.id}
            className={`flex flex-col rounded-2xl border p-4 ${col.color}`}
          >
            {/* Column Header */}
            <div className={`mb-4 flex items-center justify-between rounded-xl px-3 py-2 ${col.headerBg}`}>
              <div className="flex items-center gap-2 font-semibold text-sm">
                {col.icon}
                <span>{col.title}</span>
              </div>
              <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold shadow-sm">
                {colTasks.length}
              </span>
            </div>

            {/* Column Cards Container */}
            <div className="flex flex-col gap-3 min-h-[250px] overflow-y-auto max-h-[600px] pr-1">
              {colTasks.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-gray-200/80 bg-white/40 py-10 text-center">
                  <FaTasks className="mb-2 h-7 w-7 text-gray-300" />
                  <p className="text-xs font-medium text-gray-400">
                    No tasks here
                  </p>
                </div>
              ) : (
                colTasks.map((task) => (
                  <TaskCard
                    key={task._id || task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    statusLoading={statusLoading}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
