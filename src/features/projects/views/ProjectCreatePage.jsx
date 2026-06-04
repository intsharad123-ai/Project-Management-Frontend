import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../../../shared/components/AppLayout';
import { PROJECT_ROUTES } from '../../../config/constants';
import { useProjectController } from '../controllers/useProjectController';
import { projectModel } from '../models/projectModel';
import { ProjectForm } from '../components/ProjectForm';

const ProjectCreatePage = () => {
  const navigate = useNavigate();
  const controller = useProjectController();

  const handleSubmit = async (form) => {
    try {
      const project = await controller.createProject(form);
      const projectId = projectModel.getId(project);

      if (!projectId) {
        throw new Error('Invalid project response from server');
      }

      navigate(PROJECT_ROUTES.DETAIL(projectId), {
        replace: true,
        state: { project },
      });
    } catch {
      // error in controller
    }
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Create Project</h1>
        <p className="mb-8 text-sm text-gray-500">
          Add a new project to your workspace
        </p>
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <ProjectForm
            onSubmit={handleSubmit}
            loading={controller.actionLoading}
            error={controller.error}
            clearError={controller.clearError}
            submitLabel="Create Project"
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default ProjectCreatePage;
