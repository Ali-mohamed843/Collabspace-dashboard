import { SearchInput } from '@/components/ui'
import { ChatListItem } from '@/features/chats/components/ChatListItem'

export function ChatList({ chats, activeId, filters, onFilterChange }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-col gap-3 p-4 pb-3">
        <h1 className="text-3xl font-semibold text-gray-900">Chats</h1>
        <SearchInput
          label="Search project chats"
          placeholder="Search chats"
          value={filters.query}
          onChange={(event) => onFilterChange('query', event.target.value)}
          variant="filled"
        />
        <h2 className="rounded-control bg-gray-100 px-3 py-2 text-lg font-semibold text-gray-900">
          Project Chats
        </h2>
      </div>
      {chats.length > 0 ? (
        <ul className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 pb-4">
          {chats.map((chat) => (
            <li key={chat.id}>
              <ChatListItem chat={chat} active={chat.id === activeId} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-6 text-center text-sm text-gray-500">No chats match your search.</p>
      )}
    </div>
  )
}
