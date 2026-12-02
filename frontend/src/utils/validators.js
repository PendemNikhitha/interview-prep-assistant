const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateName(name) {
  const value = name.trim()
  if (!value) return 'Full name is required.'
  if (value.length < 2) return 'Name must be at least 2 characters.'
  return ''
}

export function validateEmail(email) {
  const value = email.trim()
  if (!value) return 'Email is required.'
  if (!EMAIL_PATTERN.test(value)) return 'Enter a valid email address.'
  return ''
}

// Login only checks that a password was typed; the server decides if it is right.
export function validateLoginPassword(password) {
  if (!password) return 'Password is required.'
  return ''
}

export function validateNewPassword(password) {
  if (!password) return 'Password is required.'
  if (password.length < 8) return 'Password must be at least 8 characters.'
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Password must contain a letter and a number.'
  }
  return ''
}

export function validateConfirmPassword(password, confirm) {
  if (!confirm) return 'Please confirm your password.'
  if (password !== confirm) return 'Passwords do not match.'
  return ''
}

// Returns true when every value in an errors object is empty.
export function isValid(errors) {
  return Object.values(errors).every((message) => !message)
}
