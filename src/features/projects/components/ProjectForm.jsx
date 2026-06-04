import { useEffect, useState } from 'react';
import { FaSave, FaTag } from 'react-icons/fa';
import {
  PRIORITY_OPTIONS,
  STATUS_FORM_OPTIONS,
} from '../../../config/constants';
import { Input } from '../../../shared/components/Input';
import { Textarea } from '../../../shared/components/Textarea';
import { Select } from '../../../shared/components/Select';
import { Button } from '../../../shared/components/Button';
import { Alert } from '../../../shared/components/Alert';

const emptyForm = {
  title: '',
  description: '',
  status: 'active',
  priority: 'medium',
  dueDate: '',
  tags: '',
};

export const ProjectForm = ({
  initialValues,
  onSubmit,
  loading,
  error,
  clearError,
  submitLabel = 'Save Project',
}) => {
  const [form, setForm] = useState(() => initialValues || emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
    }
  }, [initialValues]);

  const validate = () => {
    const errors = {};
    if (!form.title.trim()) errors.title = 'Title is required';
    else if (form.title.trim().length < 3)
      errors.title = 'Title must be at least 3 characters';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    clearError?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <Alert type="error" message={error} onClose={clearError} />}

      <Input
        id="title"
        name="title"
        label="Project title"
        placeholder="E-Commerce Website"
        value={form.title}
        onChange={handleChange}
        error={fieldErrors.title}
      />

      <Textarea
        id="description"
        name="description"
        label="Description"
        placeholder="Describe your project..."
        value={form.description}
        onChange={handleChange}
        error={fieldErrors.description}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          id="status"
          name="status"
          label="Status"
          options={STATUS_FORM_OPTIONS}
          value={form.status}
          onChange={handleChange}
        />
        <Select
          id="priority"
          name="priority"
          label="Priority"
          options={PRIORITY_OPTIONS}
          value={form.priority}
          onChange={handleChange}
        />
      </div>

      <Input
        id="dueDate"
        name="dueDate"
        type="date"
        label="Due date"
        value={form.dueDate}
        onChange={handleChange}
      />

      <Input
        id="tags"
        name="tags"
        label="Tags (comma separated, max 10)"
        placeholder="web, backend, api"
        icon={FaTag}
        value={form.tags}
        onChange={handleChange}
      />

      <Button type="submit" disabled={loading}>
        {loading ? (
          'Saving...'
        ) : (
          <span className="inline-flex items-center gap-2">
            <FaSave className="h-4 w-4" />
            {submitLabel}
          </span>
        )}
      </Button>
    </form>
  );
};
