import { MessagesSquare } from 'lucide-react'
import { EmptyState } from '@/components/ui'

export function SelectChatEmpty() {
  return (
    <EmptyState
      icon={MessagesSquare}
      title="Select Chat"
      description="Pick a conversation from the list to start messaging."
      className="h-full"
    />
  )
}
