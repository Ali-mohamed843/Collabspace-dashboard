import { runAction } from '@/api/action-results'
import {
  deleteNotification,
  listNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '@/api/notifications-api'
import { ROUTES } from '@/app/routes'
import { nowIso } from '@/lib/dates'
import { formatRelative } from '@/lib/format'

const targetOf = (data = {}) => {
  if (data.meeting_id) return ROUTES.meeting(data.meeting_id)
  if (data.task_id && data.project_id) return ROUTES.projectBoard(data.project_id)
  if (data.project_id) return ROUTES.project(data.project_id)
  return null
}

const toNotification = (notification, now) => ({
  id: notification.id,
  title: notification.title ?? 'Notification',
  message: notification.message ?? '',
  read: Boolean(notification.is_read),
  when: formatRelative(notification.created_at, now),
  to: targetOf(notification.data),
})

export async function notificationsLoader() {
  const payload = await listNotifications()
  const now = nowIso()
  return {
    unread: payload?.meta?.unread_count ?? 0,
    items: (payload?.data ?? []).map((notification) => toNotification(notification, now)),
  }
}

const NOTIFICATION_INTENTS = {
  read: (form) => runAction(() => markNotificationRead(form.get('id'))),
  'read-all': () => runAction(() => markAllNotificationsRead()),
  delete: (form) => runAction(() => deleteNotification(form.get('id'))),
}

export async function notificationsAction({ request }) {
  const form = await request.formData()
  const intent = NOTIFICATION_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}
