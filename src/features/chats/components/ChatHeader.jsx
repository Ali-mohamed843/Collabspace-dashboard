import { Link } from 'react-router'
import { ArrowLeft, Phone, Video } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Avatar, IconButton } from '@/components/ui'

export function ChatHeader({ thread }) {
  return (
    <header className="flex items-center gap-3 border-b border-gray-100 px-4 py-3">
      <Link
        to={ROUTES.chats}
        aria-label="Back to chats"
        className="-ml-1 grid size-9 place-items-center rounded-control text-gray-600 hover:bg-gray-100 lg:hidden"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
      </Link>
      <Avatar user={thread.avatar} size="md" />
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-sm font-semibold text-gray-900">{thread.title}</h2>
        <p className="truncate text-xs text-gray-500">{thread.subtitle}</p>
      </div>
      <IconButton label="Voice calls are coming soon" icon={Phone} disabled />
      <IconButton label="Video calls are coming soon" icon={Video} disabled />
    </header>
  )
}
