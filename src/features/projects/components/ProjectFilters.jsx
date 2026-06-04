import { FaFilter, FaSearch } from 'react-icons/fa';
import { STATUS_OPTIONS } from '../../../config/constants';
import { Select } from '../../../shared/components/Select';
import { Input } from '../../../shared/components/Input';

export const ProjectFilters = ({ filters, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <div className="mb-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end">
      <div className="flex-1">
        <Input
          id="search"
          name="search"
          label="Search"
          placeholder="Search by title..."
          icon={FaSearch}
          value={filters.search}
          onChange={handleChange}
        />
      </div>
      <div className="w-full sm:w-48">
        <Select
          id="status"
          name="status"
          label="Status"
          options={STATUS_OPTIONS}
          value={filters.status}
          onChange={handleChange}
        />
      </div>
      <p className="flex items-center gap-1 text-xs text-gray-500 sm:pb-2">
        <FaFilter className="h-3 w-3" />
        Filter projects
      </p>
    </div>
  );
};
