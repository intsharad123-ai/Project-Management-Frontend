import { projectModel, STATUS_STYLES } from '../models/projectModel';

export const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
      STATUS_STYLES[status] || STATUS_STYLES.active
    }`}
  >
    {projectModel.formatStatus(status)}
  </span>
);
