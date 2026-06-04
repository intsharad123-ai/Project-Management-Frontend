import { FaSpinner } from 'react-icons/fa';

export const Spinner = ({ label = 'Loading...' }) => (
  <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 text-gray-500">
    <FaSpinner className="h-8 w-8 animate-spin text-indigo-600" />
    <p className="text-sm">{label}</p>
  </div>
);
