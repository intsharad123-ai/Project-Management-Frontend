import { useCallback, useState } from 'react';
import { taskService } from '../services/taskService';
import { taskModel } from '../models/taskModel';
import { getErrorMessage } from '../../../shared/utils/errorUtils';

/**
 * Task Controller Hook
 * Handles all task business logic: loading states, error handling,
 * and wrapping service calls with proper state management.
 *
 * Used by: TasksSection (embedded in ProjectDetailPage)
 */
export const useTaskController = () => {
  const [listLoading,   setListLoading]   = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error,         setError]         = useState(null);

  const clearError = useCallback(() => setError(null), []);

  // ── Fetch all tasks for a project ──────────────────────────
  const fetchTasks = useCallback(async (projectId, params = {}) => {
    setListLoading(true);
    setError(null);
    try {
      const res = await taskService.getByProject(projectId, params);
      return {
        tasks:      res.data.data.tasks,
        pagination: res.data.data.pagination,
      };
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to load tasks');
      setError(message);
      throw err;
    } finally {
      setListLoading(false);
    }
  }, []);

  // ── Create a new task ──────────────────────────────────────
  const createTask = useCallback(async (projectId, form) => {
    setActionLoading(true);
    setError(null);
    try {
      const payload = {
        projectId,
        ...taskModel.buildPayload(form),
      };
      const res = await taskService.create(payload);
      return res.data.data.task;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to create task');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  // ── Update task fields ─────────────────────────────────────
  const updateTask = useCallback(async (taskId, form) => {
    setActionLoading(true);
    setError(null);
    try {
      const payload = taskModel.buildPayload(form);
      const res = await taskService.update(taskId, payload);
      return res.data.data.task;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to update task');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  // ── Delete a task ──────────────────────────────────────────
  const deleteTask = useCallback(async (taskId) => {
    setActionLoading(true);
    setError(null);
    try {
      await taskService.remove(taskId);
      return true;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to delete task');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  // ── Change task status only ────────────────────────────────
  const changeTaskStatus = useCallback(async (taskId, status) => {
    setActionLoading(true);
    setError(null);
    try {
      const res = await taskService.changeStatus(taskId, status);
      return res.data.data.task;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to update status');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  return {
    listLoading,
    actionLoading,
    loading: listLoading || actionLoading,
    error,
    clearError,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    changeTaskStatus,
  };
};
