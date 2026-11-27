import { request, requestPage } from '@/api/client'

const taskPath = (taskId) => `/tasks/${encodeURIComponent(taskId)}`

export const getKanban = (projectId) =>
  request(`/projects/${encodeURIComponent(projectId)}/tasks/kanban`)

export const listTasks = (filters = {}) =>
  requestPage('/tasks', {
    query: {
      search: filters.search,
      project_id: filters.projectId,
      status: filters.status,
      priority: filters.priority,
      assigned_to: filters.assignedTo,
      overdue: filters.overdue,
      page: filters.page,
      per_page: filters.perPage ?? 15,
    },
  })

export const getTask = (taskId) => request(taskPath(taskId))

export const createTask = (task) => request('/tasks', { method: 'POST', body: task })

export const updateTask = (taskId, changes) =>
  request(taskPath(taskId), { method: 'PUT', body: changes })

export const updateTaskStatus = (taskId, status) =>
  request(`${taskPath(taskId)}/status`, { method: 'PATCH', body: { status } })

export const assignTask = (taskId, assignedTo) =>
  request(`${taskPath(taskId)}/assign`, { method: 'PATCH', body: { assigned_to: assignedTo } })

export const deleteTask = (taskId) => request(taskPath(taskId), { method: 'DELETE' })
