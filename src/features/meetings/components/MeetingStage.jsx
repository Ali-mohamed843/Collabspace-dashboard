import { Link } from 'react-router'
import { Mic, MonitorUp, PhoneOff, Video } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Avatar, IconButton, buttonStyles } from '@/components/ui'

export function MeetingStage({ attendees }) {
  return (
    <section
      aria-label="Meeting video"
      className="flex flex-col overflow-hidden rounded-card bg-gray-900"
    >
      <ul className="grid flex-1 grid-cols-2 gap-3 p-4 sm:grid-cols-3">
        {attendees.map((attendee) => (
          <li
            key={attendee.id}
            className="flex aspect-video flex-col items-center justify-center gap-2 rounded-control bg-gray-800"
          >
            <Avatar user={attendee} size="md" />
            <span className="text-xs text-gray-300">{attendee.name}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2 border-t border-gray-800 p-3">
        <IconButton
          label="Microphone controls are coming soon"
          icon={Mic}
          variant="secondary"
          disabled
        />
        <IconButton
          label="Camera controls are coming soon"
          icon={Video}
          variant="secondary"
          disabled
        />
        <IconButton
          label="Screen sharing is coming soon"
          icon={MonitorUp}
          variant="secondary"
          disabled
        />
        <Link to={ROUTES.meetings} className={buttonStyles({ variant: 'danger' })}>
          <PhoneOff className="size-4" aria-hidden="true" />
          Leave
        </Link>
      </div>
    </section>
  )
}
