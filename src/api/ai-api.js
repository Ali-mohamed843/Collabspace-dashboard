import { request } from '@/api/client'

const AI_TIMEOUT_MS = 60000

export const askAssistant = ({ question, projectId }) =>
  request('/ai/ask', {
    method: 'POST',
    body: { query: question, prompt: question, project_id: projectId ?? null },
    timeoutMs: AI_TIMEOUT_MS,
  })
