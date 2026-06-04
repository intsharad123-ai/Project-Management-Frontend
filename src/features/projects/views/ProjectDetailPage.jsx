import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { AppLayout } from '../../../shared/components/AppLayout';
import { Spinner } from '../../../shared/components/Spinner';
import { Alert } from '../../../shared/components/Alert';
import { PROJECT_ROUTES } from '../../../config/constants';
import { useProjectController } from '../controllers/useProjectController';
import { projectModel } from '../models/projectModel';
import { ProjectDetailPanel } from '../components/ProjectDetailPanel';
import TasksSection from '../../tasks/views/TasksSection';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const { fetchProject, detailLoading, error, clearError } = useProjectController();
  const [project, setProject] = useState(location.state?.project ?? null);

  useEffect(() => {
    if (!id || id === 'new') return;

    const load = async () => {
      clearError();
      try {
        const data = await fetchProject(id);
        setProject(data);
      } catch {
        setProject(null);
      }
    };

    load();
  }, [id, fetchProject, clearError]);

  if (!id || id === 'new') {
    return (
      <AppLayout>
        <Alert type="error" message="Invalid project link." />
        <Link
          to={PROJECT_ROUTES.LIST}
          className="mt-4 inline-flex items-center gap-2 text-sm text-indigo-600"
        >
          <FaArrowLeft className="h-3.5 w-3.5" />
          Back to projects
        </Link>
      </AppLayout>
    );
  }

  if (detailLoading && !project) {
    return (
      <AppLayout>
        <Spinner label="Loading project..." />
      </AppLayout>
    );
  }

  if (!project) {
    return (
      <AppLayout>
        <Alert
          type="error"
          message={error || 'Project not found or you do not have access.'}
        />
        <Link
          to={PROJECT_ROUTES.LIST}
          className="mt-4 inline-flex items-center gap-2 text-sm text-indigo-600"
        >
          <FaArrowLeft className="h-3.5 w-3.5" />
          Back to projects
        </Link>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Project details (title, status, meta, tags) */}
      <ProjectDetailPanel project={project} />

      {/* ── Task Management Section ──────────────────────────
          Renders below project info on the same page.
          Receives projectId so it can call the tasks API.
      ────────────────────────────────────────────────────── */}
      <TasksSection projectId={projectModel.getId(project)} />
    </AppLayout>
  );
};

export default ProjectDetailPage;
