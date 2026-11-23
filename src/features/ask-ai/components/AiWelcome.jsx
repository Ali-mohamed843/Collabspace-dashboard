import { Sparkles } from 'lucide-react'

export function AiWelcome({ suggestions, onAsk, disabled }) {
  return (
    <section className="mb-6 flex flex-col items-center gap-3 py-6 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-500">
        <Sparkles className="size-6" aria-hidden="true" />
      </span>
      <h2 className="text-lg font-semibold text-gray-900">Hi There 👋</h2>
      <p className="text-sm text-gray-500">
        Ask about your projects, tasks, deadlines and meetings.
      </p>
      <ul className="flex flex-wrap justify-center gap-2" aria-label="Suggested questions">
        {suggestions.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => onAsk(suggestion)}
              className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:border-brand-300 hover:text-brand-700 disabled:opacity-50"
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
