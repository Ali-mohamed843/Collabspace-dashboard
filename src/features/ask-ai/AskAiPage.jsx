import { useState } from 'react'
import { useLoaderData } from 'react-router'
import { useCurrentUser } from '@/app/use-current-user'
import { Card, FormAlert, MessageBubble } from '@/components/ui'
import { AiComposer } from '@/features/ask-ai/components/AiComposer'
import { AiMessageActions } from '@/features/ask-ai/components/AiMessageActions'
import { AiWelcome } from '@/features/ask-ai/components/AiWelcome'
import { RichText } from '@/features/ask-ai/components/RichText'
import {
  getAssistant,
  getMaxQuestionLength,
  getSuggestions,
  toRichBlocks,
} from '@/features/ask-ai/ask-ai-selectors'
import { useAiConversation } from '@/features/ask-ai/use-ai-conversation'
import { formatTime } from '@/lib/format'

export function AskAiPage() {
  const { scopes } = useLoaderData()
  const user = useCurrentUser()
  const [scope, setScope] = useState('')
  const { messages, ask, pending, error } = useAiConversation({ user, assistant: getAssistant() })
  const askInScope = (question) => ask(question, scope)

  return (
    <Card padded={false} className="flex h-chat flex-col overflow-hidden">
      <header className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Collabspace AI</h1>
          <p className="text-xs text-gray-500">
            Answers use your live workspace data. Conversations aren't saved.
          </p>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto px-5 py-4">
        <div>
          <AiWelcome suggestions={getSuggestions()} onAsk={askInScope} disabled={pending} />
          <ol
            aria-label="Conversation with Collabspace AI"
            aria-live="polite"
            className="flex flex-col gap-5"
          >
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                timestamp={formatTime(message.sentAt)}
                showAuthor
              >
                {message.answer ? (
                  <div className="flex flex-col gap-2 rounded-card rounded-bl-sm bg-gray-100 px-3.5 py-2 text-gray-800">
                    <RichText blocks={toRichBlocks(message.answer.text)} />
                    {message.answer.suggestions.length > 0 ? (
                      <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Suggested follow-ups">
                        {message.answer.suggestions.map((suggestion) => (
                          <li key={suggestion}>
                            <button
                              type="button"
                              disabled={pending}
                              onClick={() => askInScope(suggestion)}
                              className="rounded-full border border-gray-200 bg-surface px-2.5 py-1 text-xs text-gray-600 hover:border-brand-300 hover:text-brand-700 disabled:opacity-50"
                            >
                              {suggestion}
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <AiMessageActions text={message.answer.text} />
                  </div>
                ) : null}
              </MessageBubble>
            ))}
            {pending ? (
              <li className="text-sm text-gray-500" role="status">
                Collabspace AI is thinking…
              </li>
            ) : null}
          </ol>
          {error ? (
            <div className="mt-4">
              <FormAlert>{error}</FormAlert>
            </div>
          ) : null}
        </div>
      </div>
      <AiComposer
        scopes={scopes}
        scope={scope}
        onScopeChange={setScope}
        onAsk={askInScope}
        pending={pending}
        maxLength={getMaxQuestionLength()}
      />
    </Card>
  )
}
