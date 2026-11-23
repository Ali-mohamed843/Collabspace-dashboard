import { Avatar } from '@/components/ui/Avatar'
import { cx } from '@/lib/classes'

export function MessageBubble({ message, timestamp, showAuthor, children }) {
  return (
    <li className={cx('flex items-end gap-2', message.mine && 'flex-row-reverse')}>
      {message.mine ? null : <Avatar user={message.author} size="xs" />}
      <div className={cx('flex max-w-md flex-col gap-1', message.mine && 'items-end')}>
        {showAuthor && !message.mine ? (
          <span className="text-xs font-medium text-gray-600">{message.author.name}</span>
        ) : null}
        <p
          className={cx(
            'rounded-card px-3.5 py-2 text-sm leading-5 break-words',
            message.mine
              ? 'rounded-br-sm bg-brand-500 text-white'
              : 'rounded-bl-sm bg-gray-100 text-gray-800',
          )}
        >
          {message.text}
        </p>
        {children}
        <time dateTime={message.sentAt} className="text-2xs text-gray-400">
          {timestamp}
        </time>
      </div>
    </li>
  )
}
