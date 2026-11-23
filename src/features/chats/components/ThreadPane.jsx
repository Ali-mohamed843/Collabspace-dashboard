import { MessageSquareX } from 'lucide-react'
import { EmptyState } from '@/components/ui'
import { ChatThread } from '@/features/chats/components/ChatThread'
import { SelectChatEmpty } from '@/features/chats/components/SelectChatEmpty'

export function ThreadPane({ thread, missing, formatTimestamp }) {
  if (missing) {
    return (
      <EmptyState
        icon={MessageSquareX}
        title="Chat not found"
        description="This project chat doesn't exist or you aren't a member."
        className="h-full"
      />
    )
  }

  if (!thread) return <SelectChatEmpty />

  return <ChatThread key={thread.id} thread={thread} formatTimestamp={formatTimestamp} />
}
