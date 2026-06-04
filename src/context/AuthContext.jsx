import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authModel } from '../features/auth/models/authModel';
import { useAuthController } from '../features/auth/controllers/useAuthController';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => authModel.getUser());
  const [isInitializing, setIsInitializing] = useState(true);
  const controller = useAuthController();

  const syncUser = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      authModel.setUser(nextUser);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      if (!authModel.isAuthenticated()) {
        setIsInitializing(false);
        return;
      }
      try {
        const currentUser = await controller.fetchCurrentUser();
        syncUser(currentUser);
      } catch {
        setUser(null);
      } finally {
        setIsInitializing(false);
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const register = useCallback(
    async (formData) => {
      const result = await controller.register(formData);
      syncUser(result.user);
      return result;
    },
    [controller, syncUser]
  );

  const login = useCallback(
    async (formData) => {
      const result = await controller.login(formData);
      syncUser(result.user);
      return result;
    },
    [controller, syncUser]
  );

  const logout = useCallback(async () => {
    await controller.logout();
    setUser(null);
  }, [controller]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user) && authModel.isAuthenticated(),
      isInitializing,
      loading: controller.loading,
      error: controller.error,
      clearError: controller.clearError,
      register,
      login,
      logout,
    }),
    [user, isInitializing, controller, register, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
