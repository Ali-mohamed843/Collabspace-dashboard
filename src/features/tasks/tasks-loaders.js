import { redirect } from 'react-router'
import { listProjects, getProjectTeams } from '@/api/projects-api'
import { getKanban } from '@/api/tasks-api'
import { ROUTES } from '@/app/routes'
import {
  getKanbanCards,
  readTaskFilters,
  toAssigneeOptions,
  toProjectOptions,
} from '@/features/tasks/tasks-selectors'

export async function tasksLoader({ request }) {
  const { projectId } = readTaskFilters(new URL(request.url).searchParams)
  const projects = toProjectOptions(await listProjects({ perPage: 100 }))
  if (projects.length === 0) return { projects, projectId: null, cards: [], assignees: [] }

  const known = projects.some((project) => project.value === projectId)
  if (!known) throw redirect(ROUTES.projectBoard(projects[0].value))

  const [kanban, teams] = await Promise.all([getKanban(projectId), getProjectTeams(projectId)])
  return {
    projects,
    projectId,
    cards: getKanbanCards(kanban),
    assignees: toAssigneeOptions(teams),
  }
}
