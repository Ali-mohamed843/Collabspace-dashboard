import { pageItems, toFileTone, toPerson } from '@/api/mappers'
import { todayKey } from '@/lib/dates'
import { formatBytes, formatShortDate, formatTime } from '@/lib/format'

export const getDefaultChatFilters = () => ({ query: '' })

export const formatChatTimestamp = (sentAt) =>
  sentAt.slice(0, 10) === todayKey() ? formatTime(sentAt) : formatShortDate(sentAt)

const toProjectAvatar = (project) => ({ id: `p-${project.id}`, name: project.name, tone: 'brand' })

export const toChatRooms = (projectsPayload, unreadCounts, activeId) =>
  pageItems(projectsPayload).map((project, index) => ({
    id: String(project.id),
    title: project.name,
    searchText: String(project.name ?? '').toLowerCase(),
    subtitle: (project.teams ?? []).map((team) => team.name).join(', ') || 'Project chat',
    avatar: toProjectAvatar(project),
    unread: String(project.id) === activeId ? 0 : (unreadCounts[index] ?? 0),
  }))

export const filterChatRooms = (rooms, { query }) => {
  const needle = query.trim().toLowerCase()
  return needle === '' ? rooms : rooms.filter((room) => room.searchText.includes(needle))
}

const toAttachment = (attachment) =>
  attachment
    ? {
        id: attachment.id,
        name: attachment.name ?? attachment.file_name ?? 'Attachment',
        tone: toFileTone(attachment.mime_type),
        meta: attachment.file_size_formatted ?? formatBytes(attachment.file_size),
      }
    : null

const toMessage = (raw, userId) => ({
  id: raw.id,
  text: raw.message ?? '',
  sentAt: raw.created_at,
  edited: Boolean(raw.is_edited),
  mine: raw.sender?.id === userId,
  author: raw.sender ? toPerson(raw.sender) : { id: 0, name: 'Unknown', tone: 'neutral' },
  parent: raw.parent
    ? { id: raw.parent.id, text: raw.parent.message ?? '', author: raw.parent.sender_name ?? '' }
    : null,
  attachment: toAttachment(raw.attachment),
})

export const toThread = (room, messagesPayload, userId) => ({
  ...room,
  messages: pageItems(messagesPayload)
    .map((raw) => toMessage(raw, userId))
    .toSorted((a, b) => a.sentAt.localeCompare(b.sentAt) || a.id - b.id),
})
