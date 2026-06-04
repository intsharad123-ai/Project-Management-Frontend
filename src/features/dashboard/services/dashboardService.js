import api from '../../../config/api';

/**
 * Dashboard Service — API layer
 * Calls GET /api/dashboard/stats.
 * JWT is auto-attached by the axios interceptor in api.js.
 */
export const dashboardService = {
  /** GET /api/dashboard/stats — fetch full dashboard summary */
  getStats() {
    return api.get('/dashboard/stats');
  },
};
