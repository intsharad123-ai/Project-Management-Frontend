import api from '../../../config/api';

/**
 * Project Service — API layer
 */
export const projectService = {
  getAll(params = {}) {
    return api.get('/projects', { params });
  },

  getById(id) {
    return api.get(`/projects/${id}`);
  },

  create(payload) {
    return api.post('/projects', payload);
  },

  update(id, payload) {
    return api.put(`/projects/${id}`, payload);
  },

  remove(id) {
    return api.delete(`/projects/${id}`);
  },

  getStats() {
    return api.get('/projects/stats/summary');
  },
};
