import { redirect } from 'react-router'
import { signInWithGoogle } from '@/api/auth-service'
import { describeError } from '@/api/error-messages'
import { claimGoogleResult } from '@/api/google-oauth'
import { safeNextPath } from '@/app/routes'

const GOOGLE_FAILED = "Google sign-in didn't work. Try again or use your email and password."

const GOOGLE_COPY = { unauthorized: GOOGLE_FAILED, invalid: GOOGLE_FAILED, server: GOOGLE_FAILED }

const GOOGLE_PROBLEMS = {
  state: 'This sign-in link expired or was already used. Please start again.',
  denied: 'Google sign-in was cancelled.',
  failed: "Google didn't complete the sign-in. Please try again.",
}

const takeResult = () => {
  const fragment = new URLSearchParams(window.location.hash.slice(1))
  const query = new URLSearchParams(window.location.search)
  window.history.replaceState(window.history.state, '', window.location.pathname)
  const read = (key) => fragment.get(key) ?? query.get(key)
  return {
    accessToken: read('access_token'),
    state: read('state'),
    error: read('error'),
    sessionToken: read('token'),
    code: read('code'),
  }
}

export async function googleCallbackLoader() {
  const result = claimGoogleResult(takeResult())
  if (!result.ok) return { formError: GOOGLE_PROBLEMS[result.reason] }
  try {
    await signInWithGoogle(result)
  } catch (error) {
    return { formError: describeError(error, GOOGLE_COPY) }
  }
  throw redirect(safeNextPath(result.next))
}
