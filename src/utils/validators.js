const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function validateUserForm(values) {
  const errors = {};
  const name = String(values.name || '').trim();
  const email = String(values.email || '').trim();

  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.role) {
    errors.role = 'Please select a role.';
  }

  if (!values.status) {
    errors.status = 'Please select a status.';
  }

  return errors;
}

export function validateLoginForm(values) {
  const errors = {};
  if (!String(values.email || '').trim()) {
    errors.email = 'Email is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validatePasswordForm(values) {
  const errors = {};
  if (!values.currentPassword) {
    errors.currentPassword = 'Current password is required.';
  }
  if (!values.newPassword) {
    errors.newPassword = 'New password is required.';
  } else if (values.newPassword.length < 8) {
    errors.newPassword = 'Password must be at least 8 characters.';
  } else if (!/(?=.*[A-Z])(?=.*\d)/.test(values.newPassword)) {
    errors.newPassword = 'Include at least 1 uppercase letter and 1 number.';
  }
  if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}
