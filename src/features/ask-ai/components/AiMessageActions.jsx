import { Copy, ThumbsDown, ThumbsUp } from 'lucide-react'
import { IconButton } from '@/components/ui'

export function AiMessageActions() {
  return (
    <div className="flex items-center gap-1">
      <IconButton label="Copying answers is coming soon" icon={Copy} disabled />
      <IconButton label="Rating answers is coming soon" icon={ThumbsUp} disabled />
      <IconButton label="Rating answers is coming soon" icon={ThumbsDown} disabled />
    </div>
  )
}
