import { useCallback, useState } from 'react';
import { authService } from '../services/authService';
import { authModel } from '../models/authModel';
import { getErrorMessage } from '../../../shared/utils/errorUtils';

/**
 * Auth Controller — business logic between views and services
 */
export const useAuthController = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const clearError = useCallback(() => setError(null), []);

  const handleAuthSuccess = useCallback((response) => {
    const { user, token } = response.data.data;
    authModel.setSession({ token, user });
    return { user, token };
  }, []);

  const register = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.register(formData);
      return handleAuthSuccess(response);
    } catch (err) {
      const message = getErrorMessage(err, 'Registration failed');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [handleAuthSuccess]);

  const login = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.login(formData);
      return handleAuthSuccess(response);
    } catch (err) {
      const message = getErrorMessage(err, 'Login failed');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [handleAuthSuccess]);

  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await authService.logout();
    } catch {
      // Client-side logout even if API fails
    } finally {
      authModel.clearSession();
      setLoading(false);
    }
  }, []);

  const fetchCurrentUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await authService.getCurrentUser();
      const { user } = response.data.data;
      authModel.setUser(user);
      return user;
    } catch (err) {
      authModel.clearSession();
      const message = getErrorMessage(err, 'Failed to load user');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    clearError,
    register,
    login,
    logout,
    fetchCurrentUser,
  };
};
