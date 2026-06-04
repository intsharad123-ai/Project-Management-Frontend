import { Link } from 'react-router-dom';
import { FaArrowLeft, FaCalendarAlt, FaEdit, FaTag, FaUser } from 'react-icons/fa';
import { PROJECT_ROUTES } from '../../../config/constants';
import { projectModel } from '../models/projectModel';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';

export const ProjectDetailPanel = ({ project }) => {
  if (!project) return null;

  const id = projectModel.getId(project);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <Link
        to={PROJECT_ROUTES.LIST}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-500"
      >
        <FaArrowLeft className="h-3.5 w-3.5" />
        Back to projects
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <StatusBadge status={project.status} />
            <PriorityBadge priority={project.priority} />
          </div>
        </div>
        <Link
          to={PROJECT_ROUTES.EDIT(id)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <FaEdit className="h-4 w-4" />
          Edit project
        </Link>
      </div>

      {project.description && (
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-gray-700">Description</h2>
          <p className="mt-2 whitespace-pre-wrap text-gray-600">{project.description}</p>
        </div>
      )}

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            <FaCalendarAlt className="h-3.5 w-3.5" />
            Due date
          </dt>
          <dd className="mt-1 text-sm font-medium text-gray-900">
            {projectModel.formatDate(project.dueDate)}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            <FaUser className="h-3.5 w-3.5" />
            Created by
          </dt>
          <dd className="mt-1 text-sm font-medium text-gray-900">
            {project.createdBy?.name || 'You'}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Created
          </dt>
          <dd className="mt-1 text-sm font-medium text-gray-900">
            {projectModel.formatDate(project.createdAt)}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Last updated
          </dt>
          <dd className="mt-1 text-sm font-medium text-gray-900">
            {projectModel.formatDate(project.updatedAt)}
          </dd>
        </div>
      </dl>

      {project.tags?.length > 0 && (
        <div className="mt-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <FaTag className="h-3.5 w-3.5" />
            Tags
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
