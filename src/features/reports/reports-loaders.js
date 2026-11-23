import { loadCurrentUser } from '@/api/auth-service'
import { getProjectOverview } from '@/api/projects-api'
import { listTeams } from '@/api/teams-api'
import {
  getMemberProductivity,
  getMyProductivity,
  getProjectsReport,
  getTasksReport,
  getTeamsReport,
} from '@/api/reports-api'
import {
  getProductivityCard,
  getProjectProgressSeries,
  getReportsView,
  toMemberOptions,
} from '@/features/reports/reports-selectors'

const optional = (promise) => promise.catch(() => null)

export async function reportsLoader() {
  const user = await loadCurrentUser()
  const [tasks, projects, teams, me, allTeams] = await Promise.all([
    getTasksReport(),
    getProjectsReport(),
    optional(getTeamsReport()),
    optional(getMyProductivity()),
    user.canManage ? optional(listTeams()) : null,
  ])
  return {
    ...getReportsView({ tasks, projects, teams, me }),
    members: allTeams ? toMemberOptions(allTeams) : [],
  }
}

export async function projectProgressLoader({ params }) {
  const overview = await getProjectOverview(params.projectId)
  return { projectId: params.projectId, series: getProjectProgressSeries(overview) }
}

export async function memberReportLoader({ params }) {
  const report = await getMemberProductivity(params.userId)
  return { userId: params.userId, card: getProductivityCard(report) }
}
