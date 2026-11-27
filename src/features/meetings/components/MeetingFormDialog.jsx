import { useEffect, useState } from 'react'
import { useFetcher } from 'react-router'
import { ROUTES } from '@/app/routes'
import {
  Button,
  Dialog,
  FloatingField,
  FloatingSelect,
  FLOATING_CONTROL,
  FormAlert,
  GuestPicker,
  useSubmitFetcher,
} from '@/components/ui'
import { cx } from '@/lib/classes'

const FIELD = cx(FLOATING_CONTROL, 'h-12')

const withCurrentDuration = (durations, minutes) =>
  durations.some((option) => option.value === String(minutes))
    ? durations
    : [...durations, { value: String(minutes), label: `${minutes} min` }]

export function MeetingFormDialog({
  open,
  onClose,
  meeting,
  projects,
  durations,
  action,
  defaultDate,
}) {
  const editing = Boolean(meeting)
  const [projectId, setProjectId] = useState(
    meeting ? String(meeting.projectId) : (projects[0]?.value ?? ''),
  )
  const people = useFetcher()
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })
  const peopleReady = people.data?.projectId === projectId
  const loadPeople = people.load
  const duration = meeting?.durationMinutes ?? 30

  useEffect(() => {
    if (open && projectId) loadPeople(ROUTES.meetingParticipants(projectId))
  }, [open, projectId, loadPeople])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? 'Edit Meeting' : 'New Meeting'}
    >
      <fetcher.Form noValidate method="post" action={action} className="flex flex-col gap-5">
        <input type="hidden" name="intent" value={editing ? 'update' : 'schedule'} />
        {editing ? <input type="hidden" name="meetingId" value={meeting.id} /> : null}
        <FormAlert>{formError}</FormAlert>

        <FloatingField label="Meeting Subject" error={fieldErrors.title}>
          {(field) => (
            <input
              {...field}
              name="title"
              maxLength={255}
              placeholder="Meeting Subject"
              defaultValue={meeting?.title}
              className={FIELD}
            />
          )}
        </FloatingField>

        <FloatingField label="Project" error={fieldErrors.project_id}>
          {(field) => (
            <FloatingSelect
              {...field}
              name="project_id"
              options={projects}
              value={projectId}
              onChange={(event) => setProjectId(event.target.value)}
            />
          )}
        </FloatingField>

        <div className="grid gap-4 sm:grid-cols-3">
          <FloatingField label="Select Date" error={fieldErrors.meeting_date}>
            {(field) => (
              <input
                {...field}
                type="date"
                name="meeting_date"
                defaultValue={meeting?.dateKey ?? defaultDate}
                className={FIELD}
              />
            )}
          </FloatingField>
          <FloatingField label="Select Time" error={fieldErrors.start_time}>
            {(field) => (
              <input
                {...field}
                type="time"
                name="start_time"
                defaultValue={meeting?.startTime ?? '10:00'}
                className={FIELD}
              />
            )}
          </FloatingField>
          <FloatingField
            label="Select Duration"
            error={fieldErrors.duration ?? fieldErrors.end_time}
          >
            {(field) => (
              <FloatingSelect
                {...field}
                name="duration"
                options={withCurrentDuration(durations, duration)}
                defaultValue={String(duration)}
              />
            )}
          </FloatingField>
        </div>

        {peopleReady ? (
          <GuestPicker
            key={projectId}
            label="Add Guests"
            name="participants"
            people={people.data.people}
            defaultValues={meeting?.attendees.map((attendee) => attendee.id) ?? []}
            error={fieldErrors.participants ?? fieldErrors.attendee_ids}
          />
        ) : (
          <p className="text-sm text-gray-500">Loading the project team…</p>
        )}

        <FloatingField label="Add Note" error={fieldErrors.description}>
          {(field) => (
            <textarea
              {...field}
              name="description"
              rows={3}
              placeholder="The Goal of this meeting is …"
              defaultValue={meeting?.description}
              className={cx(FLOATING_CONTROL, 'resize-y py-3')}
            />
          )}
        </FloatingField>

        <FloatingField label="Meeting Link (optional)" error={fieldErrors.meeting_link}>
          {(field) => (
            <input
              {...field}
              name="meeting_link"
              type="url"
              placeholder="https://meet.google.com/…"
              defaultValue={meeting?.meetingLink}
              className={FIELD}
            />
          )}
        </FloatingField>

        <Button type="submit" disabled={pending} className="h-11 w-full rounded-full">
          {pending ? 'Saving…' : editing ? 'Save Changes' : 'Add Meeting'}
        </Button>
      </fetcher.Form>
    </Dialog>
  )
}
