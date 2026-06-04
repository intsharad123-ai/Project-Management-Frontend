import { FaExclamationCircle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';

const styles = {
  error: {
    container: 'border-red-200 bg-red-50 text-red-800',
    icon: FaExclamationCircle,
  },
  success: {
    container: 'border-green-200 bg-green-50 text-green-800',
    icon: FaCheckCircle,
  },
  info: {
    container: 'border-blue-200 bg-blue-50 text-blue-800',
    icon: FaInfoCircle,
  },
};

export const Alert = ({ type = 'error', message, onClose }) => {
  if (!message) return null;

  const { container, icon: Icon } = styles[type] || styles.error;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-sm ${container}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="flex-1">{message}</p>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 text-sm font-medium opacity-70 hover:opacity-100"
        >
          Dismiss
        </button>
      )}
    </div>
  );
};
