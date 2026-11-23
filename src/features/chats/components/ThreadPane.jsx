import { MessageSquareX } from 'lucide-react'
import { EmptyState } from '@/components/ui'
import { ChatThread } from '@/features/chats/components/ChatThread'
import { SelectChatEmpty } from '@/features/chats/components/SelectChatEmpty'

export function ThreadPane({ chatId, thread, onSend, formatTimestamp }) {
  if (!chatId) return <SelectChatEmpty />

  if (!thread) {
    return (
      <EmptyState
        icon={MessageSquareX}
        title="Chat not found"
        description="This conversation does not exist."
        className="h-full"
      />
    )
  }

  return (
    <ChatThread key={thread.id} thread={thread} onSend={onSend} formatTimestamp={formatTimestamp} />
  )
}
