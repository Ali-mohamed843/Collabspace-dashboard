const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8
const MIN_NAME_LENGTH = 2

const requireText = (message) => (value) => (value.trim() === '' ? message : null)

const validateEmail = (value) => {
  if (value.trim() === '') return 'Enter your email address.'
  return EMAIL_PATTERN.test(value.trim())
    ? null
    : 'Enter a valid email address, like name@company.com.'
}

const validateNewPassword = (value) => {
  if (value === '') return 'Create a password.'
  return value.length >= MIN_PASSWORD_LENGTH
    ? null
    : `Use at least ${MIN_PASSWORD_LENGTH} characters.`
}

const validateFullName = (value) => {
  if (value.trim() === '') return 'Enter your full name.'
  return value.trim().length >= MIN_NAME_LENGTH
    ? null
    : `Use at least ${MIN_NAME_LENGTH} characters.`
}

const OTP_PATTERN = /^\d{4,6}$/

const validateOtp = (value) => {
  if (value.trim() === '') return 'Enter the code from your email.'
  return OTP_PATTERN.test(value.trim()) ? null : 'The code is the digits from your email.'
}

export const EMAIL_RULES = {
  email: validateEmail,
}

export const OTP_RULES = {
  otp: validateOtp,
}

export const NEW_PASSWORD_RULES = {
  password: validateNewPassword,
}

export const SIGN_IN_RULES = {
  email: validateEmail,
  password: requireText('Enter your password.'),
}

export const SIGN_UP_RULES = {
  fullName: validateFullName,
  email: validateEmail,
  password: validateNewPassword,
}

export const validateFields = (rules, values) =>
  Object.fromEntries(
    Object.entries(rules)
      .map(([name, validate]) => [name, validate(values[name])])
      .filter(([, message]) => message !== null),
  )

export const emptyValues = (rules) =>
  Object.fromEntries(Object.keys(rules).map((name) => [name, '']))
