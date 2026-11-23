import { useState } from 'react'
import { createOutgoingMessage } from '@/features/chats/chats-selectors'

export function useChatMessages() {
  const [sentByChat, setSentByChat] = useState({})

  const sendMessage = (chatId, text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const outgoing = createOutgoingMessage(trimmed)
    setSentByChat((current) => ({ ...current, [chatId]: [...(current[chatId] ?? []), outgoing] }))
  }

  return { sentByChat, sendMessage }
}
