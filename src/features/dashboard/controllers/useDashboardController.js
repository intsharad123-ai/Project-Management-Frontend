import { useCallback, useState } from 'react';
import { dashboardService } from '../services/dashboardService';
import { getErrorMessage } from '../../../shared/utils/errorUtils';

/**
 * useDashboardController
 * ─────────────────────────────────────────────────────────────
 * Encapsulates all state and error-handling for the dashboard
 * stats endpoint.  Components stay dumb — they just call
 * fetchDashboardStats() and render whatever they receive.
 *
 * Returns:
 *   loading          — true while the API call is in-flight
 *   error            — human-readable error string | null
 *   clearError       — reset error to null
 *   fetchDashboardStats — async () => stats object
 */
export const useDashboardController = () => {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const clearError = useCallback(() => setError(null), []);

  /**
   * Fetch aggregated dashboard statistics.
   * Returns the `data` payload from the backend directly.
   */
  const fetchDashboardStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await dashboardService.getStats();
      return res.data.data; // { totalProjects, totalTasks, completedTasks, ... }
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to load dashboard statistics');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, clearError, fetchDashboardStats };
};
