import {
  exchangeGoogleCode,
  exchangeGoogleToken,
  getMe,
  login,
  logout,
  register,
} from '@/api/auth-api'
import { cacheUser, clearSession, getCachedUser, getToken, saveToken } from '@/api/session'
import { toSessionUser } from '@/api/user-mapper'

const startSession = ({ token, user }, remember) => {
  saveToken(token, remember)
  cacheUser(toSessionUser(user))
}

export const hasSession = () => getToken() !== null

export async function signIn({ email, password, remember }) {
  startSession(await login({ email, password, remember }), remember)
}

export async function signUp({ name, email, password, remember }) {
  startSession(await register({ name, email, password }), remember)
}

const GOOGLE_EXCHANGES = {
  'google-token': exchangeGoogleToken,
  code: exchangeGoogleCode,
}

export async function signInWithGoogle({ kind, value, remember }) {
  if (kind === 'session') {
    saveToken(value, remember)
    try {
      cacheUser(toSessionUser(await getMe()))
    } catch (error) {
      clearSession()
      throw error
    }
    return
  }
  startSession(await GOOGLE_EXCHANGES[kind](value), remember)
}

export async function loadCurrentUser() {
  const cached = getCachedUser()
  if (cached) return cached
  const user = toSessionUser(await getMe())
  cacheUser(user)
  return user
}

export async function refreshCurrentUser() {
  const user = toSessionUser(await getMe())
  cacheUser(user)
  return user
}

export const rememberUser = (rawUser) => cacheUser(toSessionUser(rawUser))

export async function signOut() {
  await logout().catch(() => null)
  clearSession()
}
