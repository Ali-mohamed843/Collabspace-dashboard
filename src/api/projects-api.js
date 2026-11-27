import { request, requestPage } from '@/api/client'

const projectPath = (projectId) => `/projects/${encodeURIComponent(projectId)}`

export const listProjects = ({ search, status, priority, page, perPage = 15 } = {}) =>
  requestPage('/projects', {
    query: { search, status, priority, page, per_page: perPage, sort: 'newest' },
  })

export const getProjectOverview = (projectId, { year } = {}) =>
  request(`${projectPath(projectId)}/overview`, { query: { year } })

export const getProjectTeams = (projectId) => request(`${projectPath(projectId)}/teams`)

export const createProject = (project) => request('/projects', { method: 'POST', body: project })

export const updateProject = (projectId, changes) =>
  request(projectPath(projectId), { method: 'PUT', body: changes })

export const deleteProject = (projectId) => request(projectPath(projectId), { method: 'DELETE' })

export const assignProjectTeams = (projectId, teamIds) =>
  request(`${projectPath(projectId)}/teams`, { method: 'POST', body: { team_ids: teamIds } })

export const removeProjectTeam = (projectId, teamId) =>
  request(`${projectPath(projectId)}/teams/${encodeURIComponent(teamId)}`, { method: 'DELETE' })
