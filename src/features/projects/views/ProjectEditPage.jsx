import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { AppLayout } from '../../../shared/components/AppLayout';
import { Spinner } from '../../../shared/components/Spinner';
import { Alert } from '../../../shared/components/Alert';
import { PROJECT_ROUTES } from '../../../config/constants';
import { useProjectController } from '../controllers/useProjectController';
import { projectModel } from '../models/projectModel';
import { ProjectForm } from '../components/ProjectForm';

const ProjectEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    fetchProject,
    updateProject,
    detailLoading,
    actionLoading,
    error,
    clearError,
  } = useProjectController();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    if (!id || id === 'new') return;

    const load = async () => {
      clearError();
      try {
        const project = await fetchProject(id);
        setInitialValues(projectModel.toFormValues(project));
      } catch {
        setInitialValues(null);
      }
    };
    load();
  }, [id, fetchProject, clearError]);

  const handleSubmit = async (form) => {
    try {
      const project = await updateProject(id, form);
      const projectId = projectModel.getId(project);
      navigate(PROJECT_ROUTES.DETAIL(projectId), {
        replace: true,
        state: { project },
      });
    } catch {
      // error in controller
    }
  };

  if (!id || id === 'new') {
    return (
      <AppLayout>
        <Alert type="error" message="Invalid project link." />
        <Link to={PROJECT_ROUTES.LIST} className="mt-4 text-sm text-indigo-600">
          Back to projects
        </Link>
      </AppLayout>
    );
  }

  if (detailLoading && !initialValues) {
    return (
      <AppLayout>
        <Spinner label="Loading project..." />
      </AppLayout>
    );
  }

  if (!initialValues) {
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
      <div className="mx-auto max-w-2xl">
        <Link
          to={PROJECT_ROUTES.DETAIL(id)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          <FaArrowLeft className="h-3.5 w-3.5" />
          Back to project
        </Link>
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Edit Project</h1>
        <p className="mb-8 text-sm text-gray-500">Update project details</p>
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <ProjectForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            loading={actionLoading}
            error={error}
            clearError={clearError}
            submitLabel="Update Project"
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default ProjectEditPage;
