import { FaExclamationTriangle } from 'react-icons/fa';
import { Modal } from '../../../shared/components/Modal';
import { Button } from '../../../shared/components/Button';
import { Alert } from '../../../shared/components/Alert';

export const DeleteProjectModal = ({
  isOpen,
  project,
  loading,
  error,
  onClose,
  onConfirm,
}) => {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} title="Delete project" onClose={onClose}>
      {error && (
        <div className="mb-4">
          <Alert type="error" message={error} />
        </div>
      )}
      <div className="flex items-start gap-3 text-sm text-gray-600">
        <FaExclamationTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
        <p>
          Are you sure you want to delete{' '}
          <strong className="text-gray-900">{project.title}</strong>? This action
          cannot be undone.
        </p>
      </div>
      <div className="mt-6 flex gap-3">
        <Button
          variant="secondary"
          className="!w-auto flex-1"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          variant="danger"
          className="!w-auto flex-1"
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? 'Deleting...' : 'Delete'}
        </Button>
      </div>
    </Modal>
  );
};
