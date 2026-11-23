import { useDeferredValue, useState } from 'react'
import { useParams } from 'react-router'
import { Card } from '@/components/ui'
import { ChatList } from '@/features/chats/components/ChatList'
import { ThreadPane } from '@/features/chats/components/ThreadPane'
import {
  formatChatTimestamp,
  getChatKinds,
  getChatList,
  getChatThread,
  getDefaultChatFilters,
} from '@/features/chats/chats-selectors'
import { useChatMessages } from '@/features/chats/use-chat-messages'
import { cx } from '@/lib/classes'

export function ChatsPage() {
  const { chatId } = useParams()
  const [filters, setFilters] = useState(getDefaultChatFilters)
  const query = useDeferredValue(filters.query)
  const { sentByChat, sendMessage } = useChatMessages()

  const chats = getChatList({ ...filters, query }, sentByChat)
  const thread = chatId ? getChatThread(chatId, sentByChat[chatId]) : null

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }))

  return (
    <Card padded={false} className="grid h-chat grid-cols-1 overflow-hidden lg:grid-cols-chat">
      <aside
        className={cx('min-h-0 border-gray-100 lg:block lg:border-r', chatId ? 'hidden' : 'block')}
      >
        <ChatList
          chats={chats}
          activeId={chatId}
          filters={filters}
          kinds={getChatKinds()}
          onFilterChange={updateFilter}
          formatTimestamp={formatChatTimestamp}
        />
      </aside>
      <section
        aria-label="Conversation"
        className={cx('min-h-0 lg:block', chatId ? 'block' : 'hidden')}
      >
        <ThreadPane
          chatId={chatId}
          thread={thread}
          onSend={(text) => sendMessage(chatId, text)}
          formatTimestamp={formatChatTimestamp}
        />
      </section>
    </Card>
  )
}
