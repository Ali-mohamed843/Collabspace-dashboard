import { getCurrentUser } from '@/data/users'
import { SAMPLE_CONVERSATION, SUGGESTIONS } from '@/features/ask-ai/ask-ai-data'

const ASSISTANT = { id: 'collabspace-ai', name: 'Collabspace AI', tone: 'purple' }

export const getAssistant = () => ASSISTANT

export const getSuggestions = () => SUGGESTIONS

export function getSampleConversation() {
  const user = getCurrentUser()
  return SAMPLE_CONVERSATION.map((message) => ({
    id: message.id,
    text: message.text,
    sentAt: message.sentAt,
    mine: message.role === 'user',
    author: message.role === 'user' ? user : ASSISTANT,
    attachment: message.attachment ?? null,
  }))
}
