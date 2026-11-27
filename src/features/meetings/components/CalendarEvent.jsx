import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { AvatarStack } from '@/components/ui'
import { cx } from '@/lib/classes'
import { formatTime } from '@/lib/format'

export function CalendarEvent({ event, positioned = false }) {
  const time = `${formatTime(event.startsAt)} – ${formatTime(event.endsAt)}`
  const compact = positioned && event.compact

  return (
    <Link
      to={ROUTES.meeting(event.id)}
      title={`${event.title}\n${time}`}
      style={
        positioned ? { top: `${event.offset * 100}%`, height: `${event.length * 100}%` } : undefined
      }
      className={cx(
        'rounded-control border bg-surface shadow-card transition-colors hover:border-brand-300',
        positioned
          ? 'absolute inset-x-1 z-10 flex min-h-calendar-event flex-col overflow-hidden border-brand-100 hover:z-20'
          : 'flex items-center justify-between gap-3 border-gray-100 p-3',
        positioned && (compact ? 'justify-center px-2 py-1' : 'gap-1 p-2'),
      )}
    >
      <span className="min-w-0">
        <span className="block truncate text-xs leading-4 font-semibold text-gray-900">
          {event.title}
        </span>
        <span className="block truncate text-2xs text-gray-500">{time}</span>
      </span>
      {compact ? null : <AvatarStack users={event.attendees} />}
    </Link>
  )
}
