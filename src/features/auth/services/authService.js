import api from '../../../config/api';

/**
 * Auth Service — API layer (axios calls to backend)
 */
export const authService = {
  register(payload) {
    return api.post('/auth/register', payload);
  },

  login(payload) {
    return api.post('/auth/login', payload);
  },

  logout() {
    return api.post('/auth/logout');
  },

  getCurrentUser() {
    return api.get('/auth/me');
  },
};
