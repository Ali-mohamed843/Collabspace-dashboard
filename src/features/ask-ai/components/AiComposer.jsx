import { Send } from 'lucide-react'

export function AiComposer() {
  return (
    <form
      className="flex items-center gap-2 border-t border-gray-100 p-3"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="flex-1">
        <span className="sr-only">Message Collabspace AI</span>
        <input
          disabled
          placeholder="Ask AI is coming soon"
          className="h-10 w-full rounded-control border border-gray-200 bg-gray-50 px-3 text-sm placeholder:text-gray-400 disabled:cursor-not-allowed"
        />
      </label>
      <button
        type="submit"
        disabled
        aria-label="Send message"
        className="grid size-10 place-items-center rounded-control bg-brand-500 text-white disabled:opacity-50"
      >
        <Send className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
