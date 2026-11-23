import { request, requestPage } from '@/api/client'

const projectMessages = (projectId) => `/projects/${encodeURIComponent(projectId)}/messages`

export const listMessages = (projectId, { page, perPage = 50 } = {}) =>
  requestPage(projectMessages(projectId), { query: { page, per_page: perPage } })

export const sendMessage = (projectId, { message, parentId, fileId }) =>
  request(projectMessages(projectId), {
    method: 'POST',
    body: {
      message,
      parent_id: parentId ?? null,
      file_attachment_id: fileId ?? null,
      mentions: [],
    },
  })

export const editMessage = (messageId, message) =>
  request(`/messages/${encodeURIComponent(messageId)}`, { method: 'PATCH', body: { message } })

export const deleteMessage = (messageId) =>
  request(`/messages/${encodeURIComponent(messageId)}`, { method: 'DELETE' })

export const markMessagesRead = (projectId) =>
  request(`${projectMessages(projectId)}/mark-read`, { method: 'POST' })

export const getUnreadCount = (projectId) => request(`${projectMessages(projectId)}/unread-count`)
