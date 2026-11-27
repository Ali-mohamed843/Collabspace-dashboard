import { Send, Sparkles } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Card, CardHeader, IconButton, TextLink } from '@/components/ui'

export function AskAiCard() {
  return (
    <Card className="flex min-h-0 flex-col">
      <CardHeader title="Ask AI" action={<TextLink to={ROUTES.askAi}>Open</TextLink>} />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-control bg-brand-50 px-4 py-5 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-surface text-brand-500 shadow-card">
          <Sparkles className="size-6" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-gray-700">Ask me anything about your projects</p>
        <p className="text-xs text-gray-500">The AI assistant is coming soon.</p>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-control border border-gray-200 p-1.5 pl-3">
        <input
          disabled
          aria-label="Ask AI"
          placeholder="Ask me anything…"
          className="min-w-0 flex-1 bg-transparent text-sm placeholder:text-gray-400 disabled:cursor-not-allowed"
        />
        <IconButton label="Send question" icon={Send} disabled />
      </div>
    </Card>
  )
}
