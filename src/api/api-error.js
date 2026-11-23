export const NETWORK_ERROR_STATUS = 0

const firstMessages = (errors) =>
  Object.fromEntries(
    Object.entries(errors ?? {})
      .map(([field, messages]) => [field, Array.isArray(messages) ? messages[0] : messages])
      .filter(([, message]) => typeof message === 'string' && message !== ''),
  )

export class ApiError extends Error {
  constructor(status, errors) {
    super(`Request failed with status ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = firstMessages(errors)
  }
}

export const isApiError = (error) => error instanceof ApiError
