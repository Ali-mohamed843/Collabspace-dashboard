import { useState } from 'react'
import { Send } from 'lucide-react'
import { Select } from '@/components/ui'

export function AiComposer({ scopes, scope, onScopeChange, onAsk, pending, maxLength }) {
  const [text, setText] = useState('')
  const canSend = text.trim().length > 0 && !pending

  const submit = () => {
    if (!canSend) return
    onAsk(text)
    setText('')
  }

  return (
    <form
      className="flex flex-col gap-3 rounded-card border border-gray-100 bg-surface p-4 shadow-card focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-100"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <label>
        <span className="sr-only">Message Collabspace AI</span>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              submit()
            }
          }}
          rows={2}
          maxLength={maxLength}
          placeholder={pending ? 'Thinking…' : 'Message to ChatBot…'}
          className="w-full resize-none bg-transparent text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Select label="Ask about" options={scopes} value={scope} onChange={onScopeChange} />
        <button
          type="submit"
          disabled={!canSend}
          className="inline-flex h-9 items-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
        >
          Submit
          <Send className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
