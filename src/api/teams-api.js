import { request, requestPage } from '@/api/client'

const teamPath = (teamId) => `/teams/${encodeURIComponent(teamId)}`

export const listTeams = ({ search, page, perPage = 100 } = {}) =>
  requestPage('/teams', { query: { search, page, per_page: perPage } })

export const getTeam = (teamId) => request(teamPath(teamId))

export const listTeamRoles = () => request('/team-roles')

export const createTeam = ({ name, description, members = [] }) =>
  request('/teams', { method: 'POST', body: { name, description, members } })

export const updateTeam = (teamId, { name, description }) =>
  request(teamPath(teamId), { method: 'PUT', body: { name, description } })

export const deleteTeam = (teamId) => request(teamPath(teamId), { method: 'DELETE' })

export const assignTeamMembers = (teamId, members) =>
  request(`${teamPath(teamId)}/members`, { method: 'POST', body: { members } })

export const removeTeamMember = (teamId, userId) =>
  request(`${teamPath(teamId)}/members/${encodeURIComponent(userId)}`, { method: 'DELETE' })
