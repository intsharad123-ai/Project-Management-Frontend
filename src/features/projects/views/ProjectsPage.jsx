import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { AppLayout } from '../../../shared/components/AppLayout';
import { Alert } from '../../../shared/components/Alert';
import { PROJECT_ROUTES } from '../../../config/constants';
import { useProjectController } from '../controllers/useProjectController';
import { projectModel } from '../models/projectModel';
import { DashboardStatsBar } from '../../dashboard/components/DashboardStatsBar';
import { useDashboardController } from '../../dashboard/controllers/useDashboardController';
import { ProjectFilters } from '../components/ProjectFilters';
import { ProjectList } from '../components/ProjectList';
import { Pagination } from '../components/Pagination';
import { DeleteProjectModal } from '../components/DeleteProjectModal';

const ProjectsPage = () => {
  const {
    fetchProjects,
    deleteProject,
    listLoading,
    actionLoading,
    error,
    clearError,
  } = useProjectController();

  const {
    fetchDashboardStats,
    loading: statsLoading,
    error: statsError,
  } = useDashboardController();

  const [projects, setProjects] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ search: '', status: '' });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    clearError();

    try {
      const listData = await fetchProjects({
        page,
        limit: 9,
        ...(filters.status ? { status: filters.status } : {}),
      });
      setProjects(listData.projects);
      setPagination(listData.pagination);
    } catch {
      // error set in controller
    }

    try {
      const statsData = await fetchDashboardStats();
      setDashboardStats(statsData);
    } catch {
      // stats are optional
    }
  }, [fetchDashboardStats, fetchProjects, page, filters.status, clearError]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    setPage(1);
  }, [filters.status]);

  const filteredProjects = useMemo(() => {
    if (!filters.search.trim()) return projects;
    const q = filters.search.toLowerCase();
    return projects.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }, [projects, filters.search]);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    const id = projectModel.getId(deleteTarget);
    try {
      await deleteProject(id);
      setDeleteTarget(null);
      await loadData();
    } catch {
      // error in controller
    }
  };

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Projects</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create, track, and manage your projects
          </p>
        </div>
        <Link
          to={PROJECT_ROUTES.CREATE}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <FaPlus className="h-4 w-4" />
          New Project
        </Link>
      </div>

      {error && (
        <div className="mb-6">
          <Alert type="error" message={error} onClose={clearError} />
        </div>
      )}

      <DashboardStatsBar stats={dashboardStats} loading={statsLoading} error={statsError} />
      <ProjectFilters filters={filters} onChange={setFilters} />
      <ProjectList
        projects={filteredProjects}
        loading={listLoading}
        onDelete={setDeleteTarget}
      />
      <Pagination pagination={pagination} onPageChange={setPage} />

      <DeleteProjectModal
        isOpen={Boolean(deleteTarget)}
        project={deleteTarget}
        loading={actionLoading}
        error={deleteTarget ? error : null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </AppLayout>
  );
};

export default ProjectsPage;
