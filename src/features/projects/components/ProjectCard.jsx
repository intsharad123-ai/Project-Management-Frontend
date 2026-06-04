import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaEdit, FaEye, FaTrash } from 'react-icons/fa';
import { PROJECT_ROUTES } from '../../../config/constants';
import { projectModel } from '../models/projectModel';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';

export const ProjectCard = ({ project, onDelete }) => {
  const id = projectModel.getId(project);

  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="line-clamp-2 text-lg font-semibold text-gray-900">
          {project.title}
        </h3>
        <div className="flex shrink-0 gap-1.5">
          <StatusBadge status={project.status} />
        </div>
      </div>

      {project.description && (
        <p className="mb-4 line-clamp-2 flex-1 text-sm text-gray-500">
          {project.description}
        </p>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <PriorityBadge priority={project.priority} />
        <span className="inline-flex items-center gap-1 text-xs text-gray-500">
          <FaCalendarAlt className="h-3 w-3" />
          {projectModel.formatDate(project.dueDate)}
        </span>
      </div>

      {project.tags?.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex gap-2 border-t border-gray-100 pt-4">
        <Link
          to={PROJECT_ROUTES.DETAIL(id)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
        >
          <FaEye className="h-3.5 w-3.5" />
          View
        </Link>
        <Link
          to={PROJECT_ROUTES.EDIT(id)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-indigo-200 px-3 py-2 text-xs font-medium text-indigo-700 hover:bg-indigo-50"
        >
          <FaEdit className="h-3.5 w-3.5" />
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDelete(project)}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          <FaTrash className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
};
