import { isApiError } from '@/api/api-error'
import { describeError } from '@/api/error-messages'

export const succeeded = (extra = {}) => ({ ok: true, ...extra })

export const failed = (error, copy, fieldNames = {}) => ({
  ok: false,
  formError: describeError(error, copy),
  fieldErrors: isApiError(error)
    ? Object.fromEntries(
        Object.entries(error.fieldErrors).map(([field, message]) => {
          const base = field.split('.')[0]
          return [fieldNames[field] ?? fieldNames[base] ?? base, message]
        }),
      )
    : {},
})

export async function runAction(task, copy, fieldNames) {
  try {
    return succeeded(await task())
  } catch (error) {
    return failed(error, copy, fieldNames)
  }
}

export const readForm = async (request) => Object.fromEntries(await request.formData())

export const optionalNumber = (value) => (value === '' || value == null ? undefined : Number(value))

export const optionalText = (value) => {
  const text = String(value ?? '').trim()
  return text === '' ? undefined : text
}
