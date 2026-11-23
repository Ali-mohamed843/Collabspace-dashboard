import { isApiError, NETWORK_ERROR_STATUS } from '@/api/api-error'

const DEFAULT_COPY = {
  network: "We couldn't reach the server. Check your connection and try again.",
  unauthorized: 'Your session has ended. Please sign in again.',
  forbidden: "You don't have permission to do that.",
  notFound: "We couldn't find what you were looking for.",
  invalid: 'Please check the highlighted fields.',
  tooMany: 'Too many attempts. Wait a minute and try again.',
  server: 'Something went wrong on our side. Please try again.',
}

const STATUS_KEYS = {
  [NETWORK_ERROR_STATUS]: 'network',
  401: 'unauthorized',
  403: 'forbidden',
  404: 'notFound',
  422: 'invalid',
  429: 'tooMany',
}

export const describeError = (error, overrides = {}) => {
  const copy = { ...DEFAULT_COPY, ...overrides }
  if (!isApiError(error)) return copy.server
  return copy[STATUS_KEYS[error.status] ?? 'server']
}
