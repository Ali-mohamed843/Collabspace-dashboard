import { getDashboard } from '@/api/dashboard-api'
import { getMyTasks } from '@/api/profile-api'
import { getProjectOverview } from '@/api/projects-api'
import {
  getDashboardView,
  getProjectOverviewSeries,
} from '@/features/dashboard/dashboard-selectors'

export async function dashboardLoader() {
  const [dashboard, myTasks] = await Promise.all([getDashboard(), getMyTasks()])
  return getDashboardView(dashboard, myTasks)
}

export async function projectOverviewLoader({ params }) {
  const overview = await getProjectOverview(params.projectId)
  return { projectId: params.projectId, series: getProjectOverviewSeries(overview) }
}
