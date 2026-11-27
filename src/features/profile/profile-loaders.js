import { refreshCurrentUser } from '@/api/auth-service'
import { getDashboard } from '@/api/dashboard-api'
import { getMyFiles, getMyReport, getMyTasks } from '@/api/profile-api'
import { getEditProfileView, getProfileView } from '@/features/profile/profile-selectors'

const optional = (promise) => promise.catch(() => null)

export async function profileLoader() {
  const [user, tasks, files, report, dashboard] = await Promise.all([
    refreshCurrentUser(),
    getMyTasks(),
    getMyFiles(),
    optional(getMyReport()),
    optional(getDashboard()),
  ])
  return getProfileView({ user, tasks, files, report, activity: dashboard?.recent_activity })
}

export async function editProfileLoader() {
  const [user, tasks] = await Promise.all([refreshCurrentUser(), optional(getMyTasks())])
  return getEditProfileView({ user, tasks })
}
