import { loadCurrentUser } from '@/api/auth-service'
import { getDashboard } from '@/api/dashboard-api'
import { listFiles } from '@/api/files-api'
import { getMyTasks } from '@/api/profile-api'
import { getProjectOverview, listProjects } from '@/api/projects-api'
import {
  getDashboardView,
  getFilesView,
  getProjectOverviewSeries,
  readFileFilters,
} from '@/features/dashboard/dashboard-selectors'

const FILES_PAGE_SIZE = 60

export async function dashboardLoader() {
  const [dashboard, myTasks] = await Promise.all([getDashboard(), getMyTasks()])
  return getDashboardView(dashboard, myTasks)
}

export async function projectOverviewLoader({ params }) {
  const overview = await getProjectOverview(params.projectId)
  return { projectId: params.projectId, series: getProjectOverviewSeries(overview) }
}

export async function dashboardFilesLoader({ request }) {
  const filters = readFileFilters(new URL(request.url).searchParams)
  const [user, files, projects] = await Promise.all([
    loadCurrentUser(),
    listFiles({
      search: filters.search || undefined,
      projectId: filters.projectId || undefined,
      perPage: FILES_PAGE_SIZE,
    }),
    listProjects({ perPage: 100 }),
  ])
  return getFilesView({ files, projects, filters, user })
}
