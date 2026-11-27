const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const textOf = (value) => (value instanceof File ? '' : String(value ?? '').trim())

export const required = (message) => (value) => (textOf(value) === '' ? message : null)

export const maxLength = (limit, message) => (value) =>
  textOf(value).length > limit ? message : null

export const minLength = (limit, message) => (value) => {
  const text = textOf(value)
  return text !== '' && text.length < limit ? message : null
}

export const email = (message) => (value) => {
  const text = textOf(value)
  return text === '' || EMAIL_PATTERN.test(text) ? null : message
}

export const httpsUrl = (message) => (value) => {
  const text = textOf(value)
  if (text === '') return null
  try {
    return new URL(text).protocol === 'https:' ? null : message
  } catch {
    return message
  }
}

export const notBefore = (otherField, message) => (value, form) => {
  const date = textOf(value)
  const other = textOf(form.get(otherField))
  return date !== '' && other !== '' && date < other ? message : null
}

export const matches = (otherField, message) => (value, form) =>
  textOf(value) === textOf(form.get(otherField)) ? null : message

export function validateForm(form, rules) {
  const fieldErrors = {}
  for (const [field, checks] of Object.entries(rules)) {
    const message = checks.map((check) => check(form.get(field), form)).find(Boolean)
    if (message) fieldErrors[field] = message
  }
  if (Object.keys(fieldErrors).length === 0) return null
  return { ok: false, validationOnly: true, formError: null, fieldErrors }
}
