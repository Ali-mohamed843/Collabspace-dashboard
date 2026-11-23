import { Card, MessageBubble } from '@/components/ui'
import { AiComposer } from '@/features/ask-ai/components/AiComposer'
import { AiMessageActions } from '@/features/ask-ai/components/AiMessageActions'
import { AiWelcome } from '@/features/ask-ai/components/AiWelcome'
import { GeneratedFileCard } from '@/features/ask-ai/components/GeneratedFileCard'
import { getSampleConversation, getSuggestions } from '@/features/ask-ai/ask-ai-selectors'
import { formatTime } from '@/lib/format'

export function AskAiPage() {
  const messages = getSampleConversation()

  return (
    <Card padded={false} className="flex h-chat flex-col overflow-hidden">
      <header className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Collabspace AI</h1>
          <p className="text-xs text-gray-500">Preview · answers are coming soon</p>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto px-5 py-4">
        <div>
          <AiWelcome suggestions={getSuggestions()} />
          <ol aria-label="Conversation with Collabspace AI" className="flex flex-col gap-5">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                timestamp={formatTime(message.sentAt)}
                showAuthor
              >
                {message.attachment ? <GeneratedFileCard file={message.attachment} /> : null}
                {message.mine ? null : <AiMessageActions />}
              </MessageBubble>
            ))}
          </ol>
        </div>
      </div>
      <AiComposer />
    </Card>
  )
}
