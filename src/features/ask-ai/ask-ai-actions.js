import { optionalNumber, runAction } from '@/api/action-results'
import { askAssistant } from '@/api/ai-api'
import { getMaxQuestionLength, toAnswer } from '@/features/ask-ai/ask-ai-selectors'

const AI_COPY = {
  server: "The assistant couldn't answer right now. Please try again in a moment.",
  invalid: 'Please rephrase your question.',
}

export async function askAiAction({ request }) {
  const form = await request.formData()
  const question = String(form.get('question') ?? '')
    .trim()
    .slice(0, getMaxQuestionLength())
  if (!question) return { ok: false, formError: 'Type a question first.', fieldErrors: {} }

  return runAction(
    async () => ({
      question,
      answer: toAnswer(
        await askAssistant({ question, projectId: optionalNumber(form.get('projectId')) }),
      ),
    }),
    AI_COPY,
  )
}
