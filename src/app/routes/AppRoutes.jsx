import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AUTH_ROUTES, PROJECT_ROUTES } from '../../config/constants';
import { ProtectedRoute } from '../../features/auth/components/ProtectedRoute';
import { PublicRoute } from '../../features/auth/components/PublicRoute';
import LoginPage from '../../features/auth/views/LoginPage';
import RegisterPage from '../../features/auth/views/RegisterPage';
import DashboardPage from '../../features/auth/views/DashboardPage';
import ProjectCreatePage from '../../features/projects/views/ProjectCreatePage';
import ProjectDetailPage from '../../features/projects/views/ProjectDetailPage';
import ProjectEditPage from '../../features/projects/views/ProjectEditPage';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={AUTH_ROUTES.LOGIN} replace />} />

        <Route element={<PublicRoute />}>
          <Route path={AUTH_ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={AUTH_ROUTES.REGISTER} element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path={AUTH_ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={PROJECT_ROUTES.CREATE} element={<ProjectCreatePage />} />
          <Route path="/projects/:id/edit" element={<ProjectEditPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
        </Route>

        <Route path="*" element={<Navigate to={AUTH_ROUTES.LOGIN} replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
