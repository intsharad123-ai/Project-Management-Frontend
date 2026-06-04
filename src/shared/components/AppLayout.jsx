import { Link, useNavigate } from 'react-router-dom';
import { FaProjectDiagram, FaSignOutAlt, FaThLarge } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { AUTH_ROUTES, PROJECT_ROUTES } from '../../config/constants';
import { Button } from './Button';

export const AppLayout = ({ children }) => {
  const navigate = useNavigate();
  const { user, logout, loading } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate(AUTH_ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              to={PROJECT_ROUTES.LIST}
              className="flex items-center gap-2 text-indigo-600"
            >
              <FaProjectDiagram className="h-7 w-7" />
              <span className="text-lg font-bold text-gray-900">Project Manager</span>
            </Link>
            <nav className="hidden sm:block">
              <Link
                to={PROJECT_ROUTES.LIST}
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600"
              >
                <FaThLarge className="h-3.5 w-3.5" />
                Projects
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-gray-600 sm:inline">{user?.name}</span>
            <Button
              variant="secondary"
              className="!w-auto px-4"
              onClick={handleLogout}
              disabled={loading}
            >
              <span className="inline-flex items-center gap-2">
                <FaSignOutAlt className="h-4 w-4" />
                Logout
              </span>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
};
