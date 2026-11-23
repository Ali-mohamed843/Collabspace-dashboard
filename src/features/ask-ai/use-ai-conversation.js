import { useState } from 'react'
import { useSubmitFetcher } from '@/components/ui'
import { nowIso } from '@/lib/dates'

let nextId = 0
const newId = () => {
  nextId += 1
  return `m-${nextId}`
}

export function useAiConversation({ user, assistant }) {
  const [messages, setMessages] = useState([])
  const { fetcher, pending, formError } = useSubmitFetcher({
    onSuccess: (data) =>
      setMessages((current) => [
        ...current,
        {
          id: newId(),
          mine: false,
          author: assistant,
          sentAt: nowIso(),
          answer: data.answer,
        },
      ]),
  })

  const ask = (question, scope) => {
    const trimmed = question.trim()
    if (!trimmed || pending) return
    setMessages((current) => [
      ...current,
      { id: newId(), mine: true, author: user, sentAt: nowIso(), text: trimmed },
    ])
    fetcher.submit({ question: trimmed, projectId: scope }, { method: 'post' })
  }

  return { messages, ask, pending, error: formError }
}
