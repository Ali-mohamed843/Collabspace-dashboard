import { useDeferredValue, useState } from 'react'
import { useLoaderData, useParams } from 'react-router'
import { Card } from '@/components/ui'
import { ChatList } from '@/features/chats/components/ChatList'
import { ThreadPane } from '@/features/chats/components/ThreadPane'
import {
  filterChatRooms,
  formatChatTimestamp,
  getDefaultChatFilters,
} from '@/features/chats/chats-selectors'
import { useChatPolling } from '@/features/chats/use-chat-polling'
import { cx } from '@/lib/classes'

export function ChatsPage() {
  const { chatId } = useParams()
  const { rooms, thread, missing } = useLoaderData()
  const [filters, setFilters] = useState(getDefaultChatFilters)
  const query = useDeferredValue(filters.query)
  useChatPolling(Boolean(thread))

  return (
    <div className="grid h-chat grid-cols-1 gap-4 lg:grid-cols-chat">
      <Card
        as="aside"
        padded={false}
        className={cx('min-h-0 overflow-hidden lg:block', chatId ? 'hidden' : 'block')}
      >
        <ChatList
          chats={filterChatRooms(rooms, { query })}
          activeId={chatId}
          filters={filters}
          onFilterChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
        />
      </Card>
      <section
        aria-label="Conversation"
        className={cx('min-h-0 lg:block', chatId ? 'block' : 'hidden')}
      >
        <ThreadPane thread={thread} missing={missing} formatTimestamp={formatChatTimestamp} />
      </section>
    </div>
  )
}
