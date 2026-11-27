import { loadCurrentUser } from '@/api/auth-service'
import { listFiles } from '@/api/files-api'
import { getProjectOverview, getProjectTeams, listProjects } from '@/api/projects-api'
import { listTeams } from '@/api/teams-api'
import { getKanban } from '@/api/tasks-api'
import {
  getProjectChart,
  getProjectDetail,
  getProjectsView,
  readProjectFilters,
  toTeamOptions,
} from '@/features/projects/projects-selectors'

const emptyTeams = { data: { data: [] } }

export async function projectsLoader({ request }) {
  const filters = readProjectFilters(new URL(request.url).searchParams)
  const user = await loadCurrentUser()
  const [projects, teams] = await Promise.all([
    listProjects(filters),
    user.canManage ? listTeams() : emptyTeams,
  ])
  return { ...getProjectsView(projects), filters, teams: toTeamOptions(teams) }
}

export async function projectDetailLoader({ params }) {
  const { projectId } = params
  const user = await loadCurrentUser()
  const [overview, teams, kanban, files, allTeams] = await Promise.all([
    getProjectOverview(projectId),
    getProjectTeams(projectId),
    getKanban(projectId),
    listFiles({ projectId, perPage: 50 }),
    user.canManage ? listTeams() : emptyTeams,
  ])
  return {
    project: getProjectDetail({ overview, teams, kanban, files }, user),
    allTeams: toTeamOptions(allTeams),
  }
}

export async function projectChartLoader({ params, request }) {
  const year = new URL(request.url).searchParams.get('year') ?? ''
  const overview = await getProjectOverview(params.projectId, { year })
  return { projectId: params.projectId, ...getProjectChart(overview, year) }
}
