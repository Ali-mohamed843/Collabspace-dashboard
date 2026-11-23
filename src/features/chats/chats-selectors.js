import { NOW, TODAY } from '@/data/calendar'
import { getProject } from '@/data/projects'
import { CURRENT_USER_ID, getCurrentUser, getUser } from '@/data/users'
import { CHATS } from '@/features/chats/chats-data'
import { formatShortDate, formatTime, pluralize } from '@/lib/format'

const ANY = 'all'

const CHAT_KINDS = [
  { value: ANY, label: 'All' },
  { value: 'direct', label: 'Direct' },
  { value: 'project', label: 'Projects' },
]

const toMessage = (raw) => ({
  id: raw.id,
  text: raw.text,
  sentAt: raw.sentAt,
  mine: raw.authorId === CURRENT_USER_ID,
  author: getUser(raw.authorId),
})

function describeChat(chat) {
  if (chat.kind === 'direct') {
    const user = getUser(chat.userId)
    return { title: user.name, subtitle: user.role, avatar: user }
  }
  const project = getProject(chat.projectId)
  return {
    title: `${project.name} team`,
    subtitle: pluralize(project.memberIds.length, 'member'),
    avatar: { id: project.id, name: project.name, tone: 'brand' },
  }
}

const CHAT_VIEWS = CHATS.map((chat) => ({
  id: chat.id,
  kind: chat.kind,
  unread: chat.unread,
  ...describeChat(chat),
  messages: chat.messages.map(toMessage),
}))

const CHAT_VIEWS_BY_ID = new Map(CHAT_VIEWS.map((chat) => [chat.id, chat]))

export const formatChatTimestamp = (sentAt) =>
  sentAt.startsWith(TODAY) ? formatTime(sentAt) : formatShortDate(sentAt)

export const getChatKinds = () => CHAT_KINDS

export const getDefaultChatFilters = () => ({ query: '', kind: ANY })

export function getChatList({ query, kind }, sentByChat) {
  const needle = query.trim().toLowerCase()

  return CHAT_VIEWS.map((chat) => {
    const last = sentByChat[chat.id]?.at(-1) ?? chat.messages.at(-1)
    return {
      id: chat.id,
      kind: chat.kind,
      title: chat.title,
      avatar: chat.avatar,
      unread: chat.unread,
      preview: last.mine ? `You: ${last.text}` : last.text,
      lastAt: last.sentAt,
    }
  })
    .filter(
      (chat) =>
        (kind === ANY || chat.kind === kind) &&
        (needle === '' || `${chat.title} ${chat.preview}`.toLowerCase().includes(needle)),
    )
    .toSorted((a, b) => b.lastAt.localeCompare(a.lastAt))
}

export function getChatThread(chatId, sent = []) {
  const chat = CHAT_VIEWS_BY_ID.get(chatId)
  if (!chat) return null
  return {
    id: chat.id,
    title: chat.title,
    subtitle: chat.subtitle,
    avatar: chat.avatar,
    isGroup: chat.kind === 'project',
    messages: [...chat.messages, ...sent],
  }
}

export function createOutgoingMessage(text) {
  return {
    id: crypto.randomUUID(),
    text,
    sentAt: NOW,
    mine: true,
    author: getCurrentUser(),
  }
}
