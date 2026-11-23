import { request, requestBlob, requestPage } from '@/api/client'

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024

export const listFiles = ({ projectId, taskId, search, page, perPage = 15 } = {}) =>
  requestPage('/files', {
    query: { project_id: projectId, task_id: taskId, search, page, per_page: perPage },
  })

export const downloadFileBlob = (fileId) =>
  requestBlob(`/files/${encodeURIComponent(fileId)}/download`)

export const deleteFile = (fileId) =>
  request(`/files/${encodeURIComponent(fileId)}`, { method: 'DELETE' })

export const isUploadTooLarge = (file) => file.size > MAX_UPLOAD_BYTES

export function uploadFile({ file, projectId, taskId, name }) {
  const body = new FormData()
  body.set('file', file)
  if (projectId) body.set('project_id', String(projectId))
  if (taskId) body.set('task_id', String(taskId))
  if (name) body.set('name', name)
  return request('/files', { method: 'POST', body })
}
