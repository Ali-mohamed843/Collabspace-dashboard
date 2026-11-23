import { useState } from 'react'
import { Send } from 'lucide-react'
import { Select } from '@/components/ui'

export function AiComposer({ scopes, scope, onScopeChange, onAsk, pending, maxLength }) {
  const [text, setText] = useState('')
  const canSend = text.trim().length > 0 && !pending

  return (
    <form
      className="flex flex-wrap items-center gap-2 border-t border-gray-100 p-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (!canSend) return
        onAsk(text)
        setText('')
      }}
    >
      <Select label="Ask about" options={scopes} value={scope} onChange={onScopeChange} />
      <label className="min-w-48 flex-1">
        <span className="sr-only">Message Collabspace AI</span>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={maxLength}
          placeholder={pending ? 'Thinking…' : 'Ask Collabspace AI'}
          autoComplete="off"
          className="h-10 w-full rounded-control border border-gray-200 bg-surface px-3 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
        />
      </label>
      <button
        type="submit"
        disabled={!canSend}
        aria-label="Send message"
        className="grid size-10 place-items-center rounded-control bg-brand-500 text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
      >
        <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
