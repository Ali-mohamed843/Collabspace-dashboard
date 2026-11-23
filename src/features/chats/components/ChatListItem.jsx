import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { Avatar } from '@/components/ui'
import { cx } from '@/lib/classes'

export function ChatListItem({ chat, active }) {
  return (
    <Link
      to={ROUTES.chat(chat.id)}
      aria-current={active ? 'page' : undefined}
      className={cx(
        'flex items-center gap-3 rounded-control px-3 py-3 transition-colors',
        active ? 'bg-brand-50' : 'hover:bg-gray-50',
      )}
    >
      <Avatar user={chat.avatar} size="md" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-gray-900">{chat.title}</p>
        <p className="truncate text-xs text-gray-500">{chat.subtitle}</p>
      </div>
      {chat.unread > 0 ? (
        <span
          className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-brand-500 px-1.5 text-2xs font-semibold text-white"
          aria-label={`${chat.unread} unread`}
        >
          {chat.unread}
        </span>
      ) : null}
    </Link>
  )
}
