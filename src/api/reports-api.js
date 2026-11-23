import { request } from '@/api/client'

export const getProjectsReport = () => request('/reports/projects')

export const getTasksReport = () => request('/reports/tasks')

export const getTeamsReport = () => request('/reports/teams')

export const getMyProductivity = () => request('/reports/users')

export const getMemberProductivity = (userId) =>
  request(`/reports/users/${encodeURIComponent(userId)}`)
