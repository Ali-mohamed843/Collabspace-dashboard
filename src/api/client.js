import { ApiError, NETWORK_ERROR_STATUS } from '@/api/api-error'
import { API_ORIGIN, API_PREFIX, REQUEST_TIMEOUT_MS } from '@/api/config'
import { clearSession, getToken } from '@/api/session'

const UPLOAD_TIMEOUT_MS = 120000

const isFormData = (body) => body instanceof FormData

const buildHeaders = (token, body) => ({
  Accept: 'application/json',
  ...(body !== undefined && !isFormData(body) ? { 'Content-Type': 'application/json' } : {}),
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
})

const encodeBody = (body) => {
  if (body === undefined || isFormData(body)) return body
  return JSON.stringify(body)
}

const buildUrl = (path, query) => {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value))
  }
  const search = params.toString()
  return `${API_ORIGIN}${API_PREFIX}${path}${search ? `?${search}` : ''}`
}

async function send(path, { method = 'GET', body, query, authenticated = true, timeoutMs }) {
  const token = authenticated ? getToken() : null
  try {
    const response = await fetch(buildUrl(path, query), {
      method,
      headers: buildHeaders(token, body),
      body: encodeBody(body),
      credentials: 'omit',
      signal: AbortSignal.timeout(
        timeoutMs ?? (isFormData(body) ? UPLOAD_TIMEOUT_MS : REQUEST_TIMEOUT_MS),
      ),
    })
    return { response, token }
  } catch {
    throw new ApiError(NETWORK_ERROR_STATUS)
  }
}

const fail = (response, token, payload) => {
  if (response.status === 401 && token) clearSession()
  return new ApiError(response.status, payload?.errors)
}

export async function request(path, options = {}) {
  const { response, token } = await send(path, options)
  const payload = await response.json().catch(() => null)
  if (!response.ok || payload?.success === false) throw fail(response, token, payload)
  return payload?.data ?? null
}

export async function requestPage(path, options = {}) {
  const { response, token } = await send(path, options)
  const payload = await response.json().catch(() => null)
  if (!response.ok || payload?.success === false) throw fail(response, token, payload)
  return payload
}

export async function requestBlob(path) {
  const { response, token } = await send(path, {})
  if (!response.ok) throw fail(response, token, await response.json().catch(() => null))
  return response.blob()
}
