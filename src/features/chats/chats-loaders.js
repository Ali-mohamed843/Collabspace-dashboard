import { loadCurrentUser } from '@/api/auth-service'
import { getUnreadCount, listMessages, markMessagesRead } from '@/api/chat-api'
import { pageItems } from '@/api/mappers'
import { listProjects } from '@/api/projects-api'
import { toChatRooms, toThread } from '@/features/chats/chats-selectors'

const UNREAD_TTL_MS = 60000

const unreadCache = { ownerId: null, counts: new Map() }

const unreadCacheFor = (userId) => {
  if (unreadCache.ownerId !== userId) {
    unreadCache.ownerId = userId
    unreadCache.counts = new Map()
  }
  return unreadCache.counts
}

const fetchUnread = (projectId) =>
  getUnreadCount(projectId)
    .then((data) => data?.unread_count ?? 0)
    .catch(() => null)

async function loadUnreadCounts(projectIds, userId, activeId) {
  const counts = unreadCacheFor(userId)
  const now = Date.now()
  const stale = projectIds.filter((id) => {
    const entry = counts.get(id)
    return id !== activeId && (!entry || now - entry.at >= UNREAD_TTL_MS)
  })
  const fresh = await Promise.all(stale.map(fetchUnread))
  stale.forEach((id, index) => {
    if (fresh[index] !== null) counts.set(id, { count: fresh[index], at: now })
  })
  if (activeId) counts.set(activeId, { count: 0, at: now })
  return projectIds.map((id) => counts.get(id)?.count ?? 0)
}

const loadMessages = (projectId) =>
  listMessages(projectId)
    .then((messages) => {
      markMessagesRead(projectId).catch(() => null)
      return messages
    })
    .catch(() => null)

export async function chatsLoader({ params }) {
  const activeId = params.chatId ?? null
  const [user, projects, messages] = await Promise.all([
    loadCurrentUser(),
    listProjects({ perPage: 100 }),
    activeId ? loadMessages(activeId) : null,
  ])
  const projectIds = pageItems(projects).map((project) => String(project.id))
  const unreadCounts = await loadUnreadCounts(projectIds, user.id, activeId)
  const rooms = toChatRooms(projects, unreadCounts, activeId)
  const room = rooms.find((candidate) => candidate.id === activeId)

  if (!room || !messages) return { rooms, thread: null, missing: Boolean(activeId) }
  return { rooms, thread: toThread(room, messages, user.id), missing: false }
}
