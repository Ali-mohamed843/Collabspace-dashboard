import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { cx } from '@/lib/classes'

export function ChatListItem({ chat, active }) {
  return (
    <Link
      to={ROUTES.chat(chat.id)}
      aria-current={active ? 'page' : undefined}
      className={cx(
        'flex items-start gap-3 rounded-control px-3 py-3 transition-colors',
        active ? 'bg-gray-100' : 'hover:bg-gray-50',
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-medium text-gray-900">{chat.title}</p>
        <p className="truncate text-sm text-gray-700">Public Channel</p>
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
