import { Avatar } from '@/components/ui/Avatar'
import { cx } from '@/lib/classes'

export function MessageBubble({ message, timestamp, showAuthor, children, actions }) {
  return (
    <li className={cx('group flex items-start gap-3', message.mine && 'flex-row-reverse')}>
      {message.mine ? null : <Avatar user={message.author} size="md" />}
      <div className={cx('flex max-w-md flex-col gap-1', message.mine && 'items-end')}>
        {showAuthor && !message.mine ? (
          <span className="text-xs font-medium text-gray-600">{message.author.name}</span>
        ) : null}
        {message.parent ? (
          <blockquote className="max-w-full truncate rounded-control border-l-2 border-brand-300 bg-gray-50 px-2.5 py-1 text-xs text-gray-500">
            <span className="font-medium text-gray-700">{message.parent.author}</span>{' '}
            {message.parent.text}
          </blockquote>
        ) : null}
        {message.text ? (
          <p
            className={cx(
              'rounded-card px-3.5 py-2 text-sm leading-5 break-words whitespace-pre-line',
              message.mine
                ? 'rounded-tr-sm bg-brand-500 text-white'
                : 'rounded-tl-sm bg-surface text-gray-800 shadow-card',
            )}
          >
            {message.text}
          </p>
        ) : null}
        {children}
        <span className="flex items-center gap-2 text-2xs text-gray-400">
          <time dateTime={message.sentAt}>{timestamp}</time>
          {message.edited ? <span>· edited</span> : null}
          {actions}
        </span>
      </div>
    </li>
  )
}
