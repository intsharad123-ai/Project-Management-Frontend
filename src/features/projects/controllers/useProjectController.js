import { useCallback, useState } from 'react';
import { projectService } from '../services/projectService';
import { projectModel } from '../models/projectModel';
import { getErrorMessage } from '../../../shared/utils/errorUtils';

/**
 * Project Controller — business logic for project CRUD
 */
export const useProjectController = () => {
  const [listLoading, setListLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const clearError = useCallback(() => setError(null), []);

  const fetchProjects = useCallback(async (params = {}) => {
    setListLoading(true);
    setError(null);
    try {
      const response = await projectService.getAll(params);
      return {
        projects: response.data.data.projects,
        pagination: response.data.data.pagination,
      };
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to load projects');
      setError(message);
      throw err;
    } finally {
      setListLoading(false);
    }
  }, []);

  const fetchProject = useCallback(async (id) => {
    setDetailLoading(true);
    setError(null);
    try {
      const response = await projectService.getById(id);
      return response.data.data.project;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to load project');
      setError(message);
      throw err;
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    const response = await projectService.getStats();
    return projectModel.normalizeStats(response.data.data.stats);
  }, []);

  const createProject = useCallback(async (form) => {
    setActionLoading(true);
    setError(null);
    try {
      const payload = projectModel.buildPayload(form);
      const response = await projectService.create(payload);
      return response.data.data.project;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to create project');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  const updateProject = useCallback(async (id, form) => {
    setActionLoading(true);
    setError(null);
    try {
      const payload = projectModel.buildPayload(form, { isUpdate: true });
      const response = await projectService.update(id, payload);
      return response.data.data.project;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to update project');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  const deleteProject = useCallback(async (id) => {
    setActionLoading(true);
    setError(null);
    try {
      await projectService.remove(id);
      return true;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to delete project');
      setError(message);
      throw err;
    } finally {
      setActionLoading(false);
    }
  }, []);

  return {
    listLoading,
    detailLoading,
    actionLoading,
    loading: listLoading || detailLoading || actionLoading,
    error,
    clearError,
    fetchProjects,
    fetchProject,
    fetchStats,
    createProject,
    updateProject,
    deleteProject,
  };
};
