import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaFilter, FaSync, FaThLarge, FaColumns } from 'react-icons/fa';
import { useTaskController } from '../controllers/useTaskController';
import { taskModel, TASK_STATUS_OPTIONS } from '../models/taskModel';
import { TaskList } from '../components/TaskList';
import { TaskBoard } from '../components/TaskBoard';
import { TaskForm } from '../components/TaskForm';
import { DeleteTaskModal } from '../components/DeleteTaskModal';
import { Modal } from '../../../shared/components/Modal';
import { Alert } from '../../../shared/components/Alert';
import { Spinner } from '../../../shared/components/Spinner';

/**
 * TasksSection
 * ─────────────────────────────────────────────────────────────
 * Full Task Management UI embedded inside ProjectDetailPage.
 *
 * Features:
 *  ✔ Add Task (via modal form)
 *  ✔ List Tasks (filtered by status, auto-loads on mount)
 *  ✔ Edit Task (via modal form pre-filled with existing data)
 *  ✔ Delete Task (with confirmation modal)
 *  ✔ Change Status (inline dropdown on each TaskCard)
 *  ✔ Status filter bar  (All / To Do / In Progress / Completed)
 *  ✔ Optimistic UI updates (no full page reload after mutations)
 *
 * Props:
 *   projectId (string) — MongoDB ObjectId of the parent project
 */
const TasksSection = ({ projectId }) => {
  const {
    listLoading,
    actionLoading,
    error,
    clearError,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    changeTaskStatus,
  } = useTaskController();

  // ── Local State ─────────────────────────────────────────────
  const [tasks,          setTasks]          = useState([]);
  const [filterStatus,   setFilterStatus]   = useState('');
  const [viewMode,       setViewMode]       = useState('grid'); // 'grid' | 'board'
  const [showAddModal,   setShowAddModal]   = useState(false);
  const [editingTask,    setEditingTask]    = useState(null);   // task object | null
  const [deletingTask,   setDeletingTask]   = useState(null);   // task object | null
  const [successMsg,     setSuccessMsg]     = useState('');

  // ── Auto-dismiss success message ────────────────────────────
  useEffect(() => {
    if (!successMsg) return;
    const t = setTimeout(() => setSuccessMsg(''), 3000);
    return () => clearTimeout(t);
  }, [successMsg]);

  // ── Load tasks whenever projectId or filter changes ─────────
  const loadTasks = useCallback(async () => {
    if (!projectId) return;
    clearError();
    try {
      const params = (viewMode === 'grid' && filterStatus) ? { status: filterStatus } : {};
      const { tasks: fetched } = await fetchTasks(projectId, params);
      setTasks(fetched);
    } catch {
      // error already set in controller
    }
  }, [projectId, filterStatus, fetchTasks, clearError, viewMode]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ── Create Task ─────────────────────────────────────────────
  const handleCreate = async (form) => {
    clearError();
    try {
      const newTask = await createTask(projectId, form);
      setTasks((prev) => [newTask, ...prev]);
      setShowAddModal(false);
      setSuccessMsg('Task created successfully!');
    } catch {
      // error shown via controller.error in modal
    }
  };

  // ── Update Task ─────────────────────────────────────────────
  const handleUpdate = async (form) => {
    clearError();
    try {
      const taskId = taskModel.getId(editingTask);
      const updated = await updateTask(taskId, form);
      setTasks((prev) =>
        prev.map((t) => (taskModel.getId(t) === taskId ? updated : t))
      );
      setEditingTask(null);
      setSuccessMsg('Task updated successfully!');
    } catch {
      // error shown in modal
    }
  };

  // ── Delete Task ─────────────────────────────────────────────
  const handleDelete = async () => {
    clearError();
    try {
      const taskId = taskModel.getId(deletingTask);
      await deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => taskModel.getId(t) !== taskId));
      setDeletingTask(null);
      setSuccessMsg('Task deleted successfully!');
    } catch {
      // error shown in modal
    }
  };

  // ── Change Status (inline, no modal) ────────────────────────
  const handleStatusChange = async (taskId, status) => {
    clearError();
    try {
      const updated = await changeTaskStatus(taskId, status);
      setTasks((prev) =>
        prev.map((t) => (taskModel.getId(t) === taskId ? updated : t))
      );
      setSuccessMsg(`Status changed to "${status}"`);
    } catch {
      // error shown via alert below
    }
  };

  // ── Statistics bar ──────────────────────────────────────────
  const statCounts = {
    'To Do':       tasks.filter((t) => t.status === 'To Do').length,
    'In Progress': tasks.filter((t) => t.status === 'In Progress').length,
    'Completed':   tasks.filter((t) => t.status === 'Completed').length,
  };

  // ────────────────────────────────────────────────────────────
  return (
    <section className="mt-10">
      {/* ── Section Header ─────────────────────────────────── */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Tasks</h2>
          <p className="text-sm text-gray-500">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} in this project
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="mr-2 inline-flex rounded-lg border border-gray-200 p-0.5 bg-gray-50">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`rounded-md p-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <FaThLarge className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('board')}
              title="Board View (Kanban)"
              className={`rounded-md p-1.5 transition ${
                viewMode === 'board'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <FaColumns className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Refresh */}
          <button
            type="button"
            onClick={loadTasks}
            disabled={listLoading}
            title="Refresh tasks"
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <FaSync className={`h-3.5 w-3.5 ${listLoading ? 'animate-spin' : ''}`} />
          </button>

          {/* Add Task Button */}
          <button
            type="button"
            onClick={() => { clearError(); setShowAddModal(true); }}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <FaPlus className="h-3.5 w-3.5" />
            Add Task
          </button>
        </div>
      </div>

      {/* ── Stats Row ───────────────────────────────────────── */}
      <div className="mb-5 grid grid-cols-3 gap-3">
        {[
          { label: 'To Do',       value: statCounts['To Do'],       color: 'text-slate-700 bg-slate-50 border-slate-200' },
          { label: 'In Progress', value: statCounts['In Progress'], color: 'text-amber-800 bg-amber-50 border-amber-200' },
          { label: 'Completed',   value: statCounts['Completed'],   color: 'text-emerald-800 bg-emerald-50 border-emerald-200' },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className={`rounded-xl border px-4 py-3 text-center ${color}`}
          >
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs font-medium mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* ── Alerts ──────────────────────────────────────────── */}
      {error && (
        <Alert type="error" message={error} onClose={clearError} />
      )}
      {successMsg && (
        <Alert type="success" message={successMsg} onClose={() => setSuccessMsg('')} />
      )}

      {/* ── Status Filter Bar ────────────────────────────────── */}
      {viewMode === 'grid' && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <FaFilter className="h-3.5 w-3.5 text-gray-400" />
          {TASK_STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilterStatus(opt.value)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                filterStatus === opt.value
                  ? 'border-indigo-500 bg-indigo-600 text-white'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-indigo-300 hover:text-indigo-600'
              }`}
            >
                {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* ── Task List/Board ───────────────────────────────────── */}
      {listLoading ? (
        <Spinner label="Loading tasks..." />
      ) : viewMode === 'board' ? (
        <TaskBoard
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={setDeletingTask}
          onStatusChange={handleStatusChange}
          statusLoading={actionLoading}
        />
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={setDeletingTask}
          onStatusChange={handleStatusChange}
          statusLoading={actionLoading}
          filterStatus={filterStatus}
        />
      )}

      {/* ── Add Task Modal ───────────────────────────────────── */}
      <Modal
        isOpen={showAddModal}
        title="Add New Task"
        onClose={() => { setShowAddModal(false); clearError(); }}
      >
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => { setShowAddModal(false); clearError(); }}
          loading={actionLoading}
          error={error}
          submitLabel="Create Task"
        />
      </Modal>

      {/* ── Edit Task Modal ──────────────────────────────────── */}
      <Modal
        isOpen={Boolean(editingTask)}
        title="Edit Task"
        onClose={() => { setEditingTask(null); clearError(); }}
      >
        <TaskForm
          initialValues={taskModel.toFormValues(editingTask)}
          onSubmit={handleUpdate}
          onCancel={() => { setEditingTask(null); clearError(); }}
          loading={actionLoading}
          error={error}
          submitLabel="Update Task"
        />
      </Modal>

      {/* ── Delete Confirm Modal ─────────────────────────────── */}
      <DeleteTaskModal
        isOpen={Boolean(deletingTask)}
        task={deletingTask}
        onConfirm={handleDelete}
        onClose={() => { setDeletingTask(null); clearError(); }}
        loading={actionLoading}
      />
    </section>
  );
};

export default TasksSection;
