import { useState } from 'react'
import { Paperclip, Send } from 'lucide-react'
import { IconButton } from '@/components/ui'

export function MessageComposer({ onSend }) {
  const [text, setText] = useState('')
  const canSend = text.trim().length > 0

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canSend) return
    onSend(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-gray-100 p-3">
      <IconButton label="Attachments are coming soon" icon={Paperclip} disabled />
      <label className="flex-1">
        <span className="sr-only">Message</span>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write a message"
          autoComplete="off"
          className="h-10 w-full rounded-control border border-gray-200 bg-surface px-3 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
        />
      </label>
      <button
        type="submit"
        aria-label="Send message"
        disabled={!canSend}
        className="grid size-10 place-items-center rounded-control bg-brand-500 text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
      >
        <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
