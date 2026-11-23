import { useEffect, useState } from 'react'
import { useFetcher } from 'react-router'
import { ROUTES } from '@/app/routes'
import {
  CheckboxGroup,
  Dialog,
  FormAlert,
  FormFooter,
  SelectField,
  TextField,
  Textarea,
  useSubmitFetcher,
} from '@/components/ui'

export function MeetingFormDialog({ open, onClose, meeting, projects, action, defaultDate }) {
  const editing = Boolean(meeting)
  const [projectId, setProjectId] = useState(
    meeting ? String(meeting.projectId) : (projects[0]?.value ?? ''),
  )
  const people = useFetcher()
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })
  const peopleReady = people.data?.projectId === projectId
  const loadPeople = people.load

  useEffect(() => {
    if (open && projectId) loadPeople(ROUTES.meetingParticipants(projectId))
  }, [open, projectId, loadPeople])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? 'Edit meeting' : 'Schedule a meeting'}
    >
      <fetcher.Form method="post" action={action} className="flex flex-col gap-4">
        <input type="hidden" name="intent" value={editing ? 'update' : 'schedule'} />
        {editing ? <input type="hidden" name="meetingId" value={meeting.id} /> : null}
        <FormAlert>{formError}</FormAlert>
        <SelectField
          label="Project"
          name="project_id"
          options={projects}
          value={projectId}
          onChange={(event) => setProjectId(event.target.value)}
          error={fieldErrors.project_id}
        />
        <TextField
          label="Title"
          name="title"
          required
          maxLength={255}
          defaultValue={meeting?.title}
          error={fieldErrors.title}
        />
        <Textarea
          label="Agenda / description"
          name="description"
          defaultValue={meeting?.description}
          error={fieldErrors.description}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField
            label="Date"
            name="meeting_date"
            type="date"
            required
            defaultValue={meeting?.dateKey ?? defaultDate}
            error={fieldErrors.meeting_date}
          />
          <TextField
            label="Starts"
            name="start_time"
            type="time"
            required
            defaultValue={meeting?.startTime ?? '10:00'}
            error={fieldErrors.start_time}
          />
          <TextField
            label="Ends"
            name="end_time"
            type="time"
            required
            defaultValue={meeting?.endTime ?? '10:30'}
            error={fieldErrors.end_time}
          />
        </div>
        <TextField
          label="Meeting link (https://…)"
          name="meeting_link"
          type="url"
          pattern="https://.*"
          placeholder="https://meet.google.com/…"
          defaultValue={meeting?.meetingLink}
          error={fieldErrors.meeting_link}
        />
        {peopleReady ? (
          <CheckboxGroup
            legend="Participants"
            name="participants"
            people={people.data.people}
            defaultValues={meeting?.attendees.map((attendee) => attendee.id) ?? []}
            error={fieldErrors.participants ?? fieldErrors.attendee_ids}
          />
        ) : (
          <p className="text-sm text-gray-500">Loading the project team…</p>
        )}
        <FormFooter
          pending={pending}
          submitLabel={editing ? 'Save changes' : 'Schedule'}
          onCancel={onClose}
        />
      </fetcher.Form>
    </Dialog>
  )
}
