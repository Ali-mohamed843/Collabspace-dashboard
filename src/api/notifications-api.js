import { request, requestPage } from '@/api/client'

const notificationPath = (notificationId) => `/notifications/${encodeURIComponent(notificationId)}`

export const listNotifications = ({ unreadOnly = false, perPage = 20 } = {}) =>
  requestPage('/notifications', {
    query: { per_page: perPage, status: unreadOnly ? 'unread' : undefined },
  })

export const getUnreadNotificationCount = () => request('/notifications/unread-count')

export const markNotificationRead = (notificationId) =>
  request(`${notificationPath(notificationId)}/read`, { method: 'PATCH' })

export const markAllNotificationsRead = () =>
  request('/notifications/mark-all-read', { method: 'POST' })

export const deleteNotification = (notificationId) =>
  request(notificationPath(notificationId), { method: 'DELETE' })
