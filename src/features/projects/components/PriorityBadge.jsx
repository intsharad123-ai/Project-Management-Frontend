import { projectModel, PRIORITY_STYLES } from '../models/projectModel';

export const PriorityBadge = ({ priority }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
      PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
    }`}
  >
    {projectModel.formatPriority(priority)}
  </span>
);
