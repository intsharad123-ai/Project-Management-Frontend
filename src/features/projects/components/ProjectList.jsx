import { FaFolderOpen } from 'react-icons/fa';
import { projectModel } from '../models/projectModel';
import { ProjectCard } from './ProjectCard';
import { Spinner } from '../../../shared/components/Spinner';

export const ProjectList = ({ projects, loading, onDelete }) => {
  if (loading && projects.length === 0) {
    return <Spinner label="Loading projects..." />;
  }

  if (!loading && projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
        <FaFolderOpen className="mx-auto h-12 w-12 text-gray-300" />
        <p className="mt-4 text-sm font-medium text-gray-900">No projects found</p>
        <p className="mt-1 text-sm text-gray-500">
          Create your first project or adjust filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={projectModel.getId(project)}
          project={project}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
