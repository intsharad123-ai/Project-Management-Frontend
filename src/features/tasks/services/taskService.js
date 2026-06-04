import api from '../../../config/api';

/**
 * Task Service — API layer
 * All HTTP calls to /api/tasks endpoints.
 * JWT token is auto-attached by the axios interceptor in api.js
 */
export const taskService = {
  /** POST /api/tasks — create a new task under a project */
  create(payload) {
    return api.post('/tasks', payload);
  },

  /** GET /api/tasks/project/:projectId — fetch all tasks for a project */
  getByProject(projectId, params = {}) {
    return api.get(`/tasks/project/${projectId}`, { params });
  },

  /** PUT /api/tasks/:id — update title / description / status */
  update(id, payload) {
    return api.put(`/tasks/${id}`, payload);
  },

  /** DELETE /api/tasks/:id — permanently delete a task */
  remove(id) {
    return api.delete(`/tasks/${id}`);
  },

  /** PATCH /api/tasks/:id/status — change status only */
  changeStatus(id, status) {
    return api.patch(`/tasks/${id}/status`, { status });
  },
};
