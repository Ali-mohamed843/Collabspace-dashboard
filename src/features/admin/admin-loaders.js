import { redirect } from 'react-router'
import { getAiSettings, listAuditLogs } from '@/api/admin-api'
import { loadCurrentUser } from '@/api/auth-service'
import { listUsers } from '@/api/users-api'
import { ROUTES } from '@/app/routes'
import {
  getAiSettingsView,
  getAuditView,
  getUsersView,
  readAdminFilters,
} from '@/features/admin/admin-selectors'

const TAB_LOADERS = {
  users: async (filters) => ({
    users: getUsersView(
      await listUsers({
        search: filters.search || undefined,
        role: filters.role || undefined,
        status: filters.status || undefined,
        page: filters.page,
      }),
    ),
  }),
  ai: async () => ({ settings: getAiSettingsView(await getAiSettings()) }),
  audit: async (filters) => ({
    audit: getAuditView(
      await listAuditLogs({ page: filters.page, search: filters.search || undefined }),
    ),
  }),
}

export async function adminLoader({ request }) {
  const user = await loadCurrentUser()
  if (!user.isAdmin) throw redirect(ROUTES.dashboard)
  const filters = readAdminFilters(new URL(request.url).searchParams)
  return {
    filters,
    currentUserId: user.id,
    isAdmin: user.isAdmin,
    ...(await TAB_LOADERS[filters.tab](filters)),
  }
}
