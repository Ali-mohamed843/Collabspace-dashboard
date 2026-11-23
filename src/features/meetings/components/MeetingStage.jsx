import { Link } from 'react-router'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Avatar, buttonStyles } from '@/components/ui'

export function MeetingStage({ attendees, joinUrl, title }) {
  return (
    <section
      aria-label="Meeting room"
      className="flex flex-col overflow-hidden rounded-card bg-gray-900"
    >
      <ul className="grid flex-1 grid-cols-2 gap-3 p-4 sm:grid-cols-3">
        {attendees.map((attendee) => (
          <li
            key={attendee.id}
            className="flex aspect-video flex-col items-center justify-center gap-2 rounded-control bg-gray-800 px-2 text-center"
          >
            <Avatar user={attendee} size="md" />
            <span className="truncate text-xs text-gray-300">{attendee.name}</span>
          </li>
        ))}
        {attendees.length === 0 ? (
          <li className="col-span-full py-10 text-center text-sm text-gray-400">
            No participants invited yet.
          </li>
        ) : null}
      </ul>
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-gray-800 p-3">
        {joinUrl ? (
          <a
            href={joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles()}
            aria-label={`Join ${title} (opens in a new tab)`}
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            Join meeting
          </a>
        ) : (
          <span className="text-sm text-gray-400">No meeting link yet</span>
        )}
        <Link to={ROUTES.meetings} className={buttonStyles({ variant: 'secondary' })}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to calendar
        </Link>
      </div>
    </section>
  )
}
