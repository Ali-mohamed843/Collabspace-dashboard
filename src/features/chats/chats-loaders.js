import { loadCurrentUser } from '@/api/auth-service'
import { getUnreadCount, listMessages, markMessagesRead } from '@/api/chat-api'
import { pageItems } from '@/api/mappers'
import { listProjects } from '@/api/projects-api'
import { toChatRooms, toThread } from '@/features/chats/chats-selectors'

const unreadOf = (projectId) =>
  getUnreadCount(projectId)
    .then((data) => data?.unread_count ?? 0)
    .catch(() => 0)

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
  const unreadCounts = await Promise.all(pageItems(projects).map((project) => unreadOf(project.id)))
  const rooms = toChatRooms(projects, unreadCounts, activeId)
  const room = rooms.find((candidate) => candidate.id === activeId)

  if (!room || !messages) return { rooms, thread: null, missing: Boolean(activeId) }
  return { rooms, thread: toThread(room, messages, user.id), missing: false }
}
