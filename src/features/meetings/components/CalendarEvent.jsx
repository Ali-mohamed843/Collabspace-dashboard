import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { AvatarStack } from '@/components/ui'
import { formatTime } from '@/lib/format'

export function CalendarEvent({ event, positioned = false }) {
  return (
    <Link
      to={ROUTES.meeting(event.id)}
      style={
        positioned ? { top: `${event.offset * 100}%`, height: `${event.length * 100}%` } : undefined
      }
      className={
        positioned
          ? 'absolute inset-x-1 flex flex-col gap-1 overflow-hidden rounded-control border border-brand-100 bg-surface p-2 shadow-card transition-colors hover:border-brand-300'
          : 'flex items-center justify-between gap-3 rounded-control border border-gray-100 bg-surface p-3 shadow-card hover:border-brand-300'
      }
    >
      <span className="min-w-0">
        <span className="block truncate text-xs font-semibold text-gray-900">{event.title}</span>
        <span className="block text-2xs text-gray-500">
          {formatTime(event.startsAt)} – {formatTime(event.endsAt)}
        </span>
      </span>
      <AvatarStack users={event.attendees} />
    </Link>
  )
}
