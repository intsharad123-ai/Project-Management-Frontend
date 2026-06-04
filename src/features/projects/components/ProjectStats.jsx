import { FaArchive, FaCheckCircle, FaFolderOpen, FaPauseCircle } from 'react-icons/fa';

const statCards = [
  { key: 'total', label: 'Total Projects', icon: FaFolderOpen, color: 'text-indigo-600 bg-indigo-50' },
  { key: 'active', label: 'Active', icon: FaCheckCircle, color: 'text-emerald-600 bg-emerald-50' },
  { key: 'on-hold', label: 'On Hold', icon: FaPauseCircle, color: 'text-amber-600 bg-amber-50' },
  { key: 'completed', label: 'Completed', icon: FaCheckCircle, color: 'text-blue-600 bg-blue-50' },
  { key: 'archived', label: 'Archived', icon: FaArchive, color: 'text-gray-600 bg-gray-100' },
];

export const ProjectStats = ({ stats }) => {
  if (!stats) return null;

  const values = {
    total: stats.totalProjects,
    active: stats.byStatus?.active ?? 0,
    'on-hold': stats.byStatus?.['on-hold'] ?? 0,
    completed: stats.byStatus?.completed ?? 0,
    archived: stats.byStatus?.archived ?? 0,
  };

  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {statCards.map(({ key, label, icon: Icon, color }) => (
        <div
          key={key}
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{values[key]}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
