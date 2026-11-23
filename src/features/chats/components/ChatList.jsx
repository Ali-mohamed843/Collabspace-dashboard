import { SearchInput, Tabs } from '@/components/ui'
import { ChatListItem } from '@/features/chats/components/ChatListItem'

export function ChatList({ chats, activeId, filters, kinds, onFilterChange, formatTimestamp }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-col gap-3 p-4 pb-0">
        <h1 className="text-xl font-semibold text-gray-900">Chats</h1>
        <SearchInput
          label="Search chats"
          value={filters.query}
          onChange={(event) => onFilterChange('query', event.target.value)}
        />
        <Tabs
          label="Chat type"
          items={kinds}
          value={filters.kind}
          onChange={(value) => onFilterChange('kind', value)}
        />
      </div>
      {chats.length > 0 ? (
        <ul className="min-h-0 flex-1 overflow-y-auto p-2">
          {chats.map((chat) => (
            <li key={chat.id}>
              <ChatListItem
                chat={chat}
                active={chat.id === activeId}
                timestamp={formatTimestamp(chat.lastAt)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-6 text-center text-sm text-gray-500">No chats match your search.</p>
      )}
    </div>
  )
}
