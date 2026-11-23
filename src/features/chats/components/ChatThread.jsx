import { ChatHeader } from '@/features/chats/components/ChatHeader'
import { MessageBubble } from '@/components/ui'
import { MessageComposer } from '@/features/chats/components/MessageComposer'

export function ChatThread({ thread, onSend, formatTimestamp }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <ChatHeader thread={thread} />
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto px-4 py-4">
        <ol aria-label={`Messages with ${thread.title}`} className="flex flex-col gap-4">
          {thread.messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              timestamp={formatTimestamp(message.sentAt)}
              showAuthor={thread.isGroup}
            />
          ))}
        </ol>
      </div>
      <MessageComposer onSend={onSend} />
    </div>
  )
}
