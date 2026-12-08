import { useEffect, useState } from 'react';
import { validateUserForm } from '../../utils/validators';

const INITIAL_VALUES = {
  name: '',
  email: '',
  role: 'Analyst',
  status: 'Active',
};

export default function UserForm({ initialData = null, onSubmit, onCancel }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setValues({
        name: initialData.name || '',
        email: initialData.email || '',
        role: initialData.role || 'Analyst',
        status: initialData.status || 'Active',
      });
    } else {
      setValues(INITIAL_VALUES);
    }
    setErrors({});
  }, [initialData]);

  const handleChange = (field, val) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateUserForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    onSubmit(values);
  };

  return (
    <form id="user-form" onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
      <div className="form-group">
        <label htmlFor="user-name" className="form-label">
          Full Name
        </label>
        <input
          id="user-name"
          type="text"
          className={`form-input ${errors.name ? 'has-error' : ''}`}
          value={values.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g. Elena Rostova"
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="user-email" className="form-label">
          Email Address
        </label>
        <input
          id="user-email"
          type="email"
          className={`form-input ${errors.email ? 'has-error' : ''}`}
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="e.g. elena@company.io"
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="detail-grid">
        <div className="form-group">
          <label htmlFor="user-role" className="form-label">
            Role
          </label>
          <select
            id="user-role"
            className={`form-select ${errors.role ? 'has-error' : ''}`}
            value={values.role}
            onChange={(e) => handleChange('role', e.target.value)}
          >
            <option value="Admin">Admin</option>
            <option value="Analyst">Analyst</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
          {errors.role && <span className="form-error">{errors.role}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="user-status" className="form-label">
            Status
          </label>
          <select
            id="user-status"
            className={`form-select ${errors.status ? 'has-error' : ''}`}
            value={values.status}
            onChange={(e) => handleChange('status', e.target.value)}
          >
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>
          {errors.status && <span className="form-error">{errors.status}</span>}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initialData ? 'Save Changes' : 'Create User'}
        </button>
      </div>
    </form>
  );
}
