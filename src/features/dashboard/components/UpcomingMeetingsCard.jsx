import { Link } from 'react-router'
import { CalendarDays, Video } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Card, CardHeader, TextLink, buttonStyles } from '@/components/ui'
import { CardEmptyText } from '@/features/dashboard/components/CardEmptyText'
import { formatShortDate, formatTime } from '@/lib/format'

export function UpcomingMeetingsCard({ meetings }) {
  return (
    <Card className="flex min-h-0 flex-col">
      <CardHeader
        title="Upcoming meetings"
        action={<TextLink to={ROUTES.meetings}>View all</TextLink>}
      />
      {meetings.length === 0 ? <CardEmptyText>No upcoming meetings.</CardEmptyText> : null}
      <ul className="-mr-2 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-2">
        {meetings.map((meeting) => (
          <li key={meeting.id} className="rounded-control border border-gray-100 p-3">
            <div className="flex items-center justify-between gap-2">
              <Link
                to={ROUTES.meeting(meeting.id)}
                className="truncate text-sm font-medium text-gray-900 hover:text-brand-600"
              >
                {meeting.title}
              </Link>
              <span className="flex shrink-0 items-center gap-1 text-xs text-gray-500">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                {formatShortDate(meeting.startsAt)}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <AvatarStack users={meeting.attendees} />
              <span className="text-xs text-gray-500">
                {formatTime(meeting.startsAt)} – {formatTime(meeting.endsAt)}
              </span>
              {meeting.joinUrl ? (
                <a
                  href={meeting.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Join ${meeting.title} (opens in a new tab)`}
                  title={`Join ${meeting.title}`}
                  className={buttonStyles({ variant: 'secondary', size: 'icon' })}
                >
                  <Video className="size-5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
