import { Avatar, Badge, Button, FormAlert, useSubmitFetcher } from '@/components/ui'

export function AttendancePanel({ meeting, canManage }) {
  const { fetcher, pending, formError } = useSubmitFetcher()
  const saved = fetcher.state === 'idle' && fetcher.data?.ok

  if (meeting.attendees.length === 0) {
    return <p className="text-sm text-gray-500">No participants invited.</p>
  }

  return (
    <fetcher.Form method="post" className="flex flex-col gap-3">
      <input type="hidden" name="intent" value="attendance" />
      <input type="hidden" name="meetingId" value={meeting.id} />
      <ul className="flex flex-col gap-3">
        {meeting.attendees.map((attendee) => (
          <li key={attendee.id} className="flex items-center gap-3">
            <input type="hidden" name="participant" value={attendee.id} />
            <Avatar user={attendee} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">{attendee.name}</p>
              <p className="truncate text-xs text-gray-500">{attendee.role}</p>
            </div>
            {canManage ? (
              <label className="flex items-center gap-2 text-xs text-gray-600">
                <input
                  type="checkbox"
                  name="attended"
                  value={attendee.id}
                  defaultChecked={attendee.attended}
                  className="size-4 accent-brand-500"
                />
                Attended
              </label>
            ) : (
              <Badge tone={attendee.attended ? 'success' : 'neutral'}>
                {attendee.attended ? 'Attended' : 'Not marked'}
              </Badge>
            )}
          </li>
        ))}
      </ul>
      {canManage ? (
        <>
          <FormAlert>{formError}</FormAlert>
          {saved ? <FormAlert tone="success">Attendance saved.</FormAlert> : null}
          <Button type="submit" size="sm" disabled={pending} className="self-start">
            {pending ? 'Saving…' : 'Save attendance'}
          </Button>
        </>
      ) : null}
    </fetcher.Form>
  )
}
