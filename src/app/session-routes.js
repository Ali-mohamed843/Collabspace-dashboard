import { redirect } from 'react-router'
import { isApiError } from '@/api/api-error'
import { hasSession, loadCurrentUser, signOut } from '@/api/auth-service'
import { ROUTES, safeNextPath, signInPath } from '@/app/routes'

const currentPath = (request) => {
  const url = new URL(request.url)
  return `${url.pathname}${url.search}`
}

export const rootLoader = () => redirect(hasSession() ? ROUTES.dashboard : ROUTES.signIn)

export async function requireUser({ request }) {
  if (!hasSession()) throw redirect(signInPath(currentPath(request)))
  try {
    return await loadCurrentUser()
  } catch (error) {
    if (isApiError(error) && error.status === 401) throw redirect(signInPath(currentPath(request)))
    throw error
  }
}

export const withSession = (loader) => async (args) => {
  try {
    return await loader(args)
  } catch (error) {
    if (isApiError(error) && error.status === 401) {
      throw redirect(signInPath(currentPath(args.request)))
    }
    throw error
  }
}

export const redirectIfSignedIn = ({ request }) => {
  if (!hasSession()) return null
  throw redirect(safeNextPath(new URL(request.url).searchParams.get('next')))
}

export async function signOutAction() {
  await signOut()
  return redirect(ROUTES.signIn)
}

export const signOutLoader = () => redirect(ROUTES.dashboard)
