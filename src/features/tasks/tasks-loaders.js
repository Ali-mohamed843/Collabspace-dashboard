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

const loadBoard = (projectId) => Promise.all([getKanban(projectId), getProjectTeams(projectId)])

const settle = (promise) =>
  promise.then(
    (value) => ({ value }),
    (error) => ({ error }),
  )

export async function tasksLoader({ request }) {
  const { projectId } = readTaskFilters(new URL(request.url).searchParams)
  const early = projectId ? settle(loadBoard(projectId)) : null
  const projects = toProjectOptions(await listProjects({ perPage: 100 }))
  if (projects.length === 0) return { projects, projectId: null, cards: [], assignees: [] }

  const known = projects.some((project) => project.value === projectId)
  if (!known) throw redirect(ROUTES.projectBoard(projects[0].value))

  const board = await early
  if (board.error) throw board.error
  const [kanban, teams] = board.value
  return {
    projects,
    projectId,
    cards: getKanbanCards(kanban),
    assignees: toAssigneeOptions(teams),
  }
}
