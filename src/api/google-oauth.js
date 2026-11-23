import { GOOGLE_CLIENT_ID } from '@/api/config'

const AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth'
const GOOGLE_HOST = 'accounts.google.com'
const SCOPES = 'openid email profile'
const STATE_KEY = 'collabspace.google-oauth'
const ATTEMPT_TTL_MS = 10 * 60 * 1000

export const usesDirectGoogleFlow = () => GOOGLE_CLIENT_ID !== ''

const storeAttempt = (attempt) => {
  try {
    window.sessionStorage.setItem(STATE_KEY, JSON.stringify({ ...attempt, startedAt: Date.now() }))
  } catch {
    return
  }
}

const takeAttempt = () => {
  try {
    const raw = window.sessionStorage.getItem(STATE_KEY)
    window.sessionStorage.removeItem(STATE_KEY)
    const attempt = raw ? JSON.parse(raw) : null
    return attempt && Date.now() - attempt.startedAt < ATTEMPT_TTL_MS ? attempt : null
  } catch {
    return null
  }
}

export const isGoogleAuthUrl = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.hostname === GOOGLE_HOST
  } catch {
    return false
  }
}

export function buildDirectGoogleUrl({ redirectUri, remember, next }) {
  const state = crypto.randomUUID()
  storeAttempt({ mode: 'direct', state, remember, next })
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: 'token',
    scope: SCOPES,
    state,
    include_granted_scopes: 'true',
    prompt: 'select_account',
  })
  return `${AUTH_ENDPOINT}?${params}`
}

export const rememberBackendAttempt = ({ remember, next }) =>
  storeAttempt({ mode: 'backend', remember, next })

const ERROR_REASONS = { access_denied: 'denied' }

export function claimGoogleResult({ accessToken, state, error, sessionToken, code }) {
  const attempt = takeAttempt()
  if (!attempt) return { ok: false, reason: 'state' }
  if (error) return { ok: false, reason: ERROR_REASONS[error] ?? 'failed' }

  const base = { ok: true, remember: Boolean(attempt.remember), next: attempt.next ?? null }

  if (attempt.mode === 'direct') {
    if (!state || attempt.state !== state) return { ok: false, reason: 'state' }
    return accessToken
      ? { ...base, kind: 'google-token', value: accessToken }
      : { ok: false, reason: 'failed' }
  }

  if (sessionToken) return { ...base, kind: 'session', value: sessionToken }
  if (code) return { ...base, kind: 'code', value: code }
  if (accessToken) return { ...base, kind: 'google-token', value: accessToken }
  return { ok: false, reason: 'failed' }
}
