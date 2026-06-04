import { FaExclamationTriangle } from 'react-icons/fa';
import { Modal } from '../../../shared/components/Modal';

/**
 * DeleteTaskModal
 * Confirmation dialog before permanently deleting a task.
 *
 * Props:
 *   task          — task object to delete (shows title in message)
 *   isOpen        — controls visibility
 *   onConfirm()   — called when user confirms deletion
 *   onClose()     — called when user cancels
 *   loading       — disables confirm button during API call
 */
export const DeleteTaskModal = ({ task, isOpen, onConfirm, onClose, loading }) => {
  return (
    <Modal isOpen={isOpen} title="Delete Task" onClose={onClose}>
      <div className="space-y-4">
        {/* Warning Icon + Message */}
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <FaExclamationTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
          <div className="text-sm text-red-700">
            <p className="font-medium">Are you sure?</p>
            <p className="mt-0.5 text-red-600">
              Task{' '}
              <span className="font-semibold">&ldquo;{task?.title}&rdquo;</span>{' '}
              will be permanently deleted. This action cannot be undone.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? 'Deleting...' : 'Yes, Delete'}
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};
