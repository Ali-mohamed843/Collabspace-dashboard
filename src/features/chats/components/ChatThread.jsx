import { useState } from 'react'
import { FileCard, MessageBubble } from '@/components/ui'
import { ChatHeader } from '@/features/chats/components/ChatHeader'
import { EditMessageDialog } from '@/features/chats/components/EditMessageDialog'
import { MessageActions } from '@/features/chats/components/MessageActions'
import { MessageComposer } from '@/features/chats/components/MessageComposer'

export function ChatThread({ thread, formatTimestamp }) {
  const [replyTo, setReplyTo] = useState(null)
  const [editing, setEditing] = useState(null)

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <ChatHeader thread={thread} />
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto px-1 py-2">
        {thread.messages.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">
            No messages yet. Say hello to the team.
          </p>
        ) : (
          <ol aria-label={`Messages in ${thread.title}`} className="flex flex-col gap-4">
            {thread.messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                timestamp={formatTimestamp(message.sentAt)}
                showAuthor
                actions={
                  <MessageActions
                    message={message}
                    chatId={thread.id}
                    onReply={setReplyTo}
                    onEdit={setEditing}
                  />
                }
              >
                {message.attachment ? (
                  <div className="w-72 max-w-full">
                    <FileCard file={message.attachment} />
                  </div>
                ) : null}
              </MessageBubble>
            ))}
          </ol>
        )}
      </div>
      <MessageComposer replyTo={replyTo} onCancelReply={() => setReplyTo(null)} />
      <EditMessageDialog message={editing} onClose={() => setEditing(null)} />
    </div>
  )
}
