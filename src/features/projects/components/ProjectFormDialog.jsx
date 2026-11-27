import { useState } from 'react'
import {
  Button,
  Dialog,
  FileDropzone,
  FloatingField,
  FloatingSelect,
  FLOATING_CONTROL,
  FormAlert,
  GuestPicker,
  useSubmitFetcher,
} from '@/components/ui'
import { cx } from '@/lib/classes'

const NAME_MAX = 255
const FIELD = cx(FLOATING_CONTROL, 'h-12')

export function ProjectFormDialog({ open, onClose, project, teams, options, action }) {
  const editing = Boolean(project)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })
  const [startDate, setStartDate] = useState(project?.startDate ?? '')
  const teamIds = project?.teams.map((team) => team.id) ?? []

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? 'Edit Project' : 'New Project'}
    >
      <fetcher.Form
        noValidate
        method="post"
        action={action}
        encType="multipart/form-data"
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="intent" value={editing ? 'update' : 'create'} />
        {editing ? (
          <input type="hidden" name="projectId" value={project.id} />
        ) : (
          <input type="hidden" name="status" value="Pending" />
        )}
        {teamIds.map((teamId) => (
          <input key={teamId} type="hidden" name="previousTeams" value={teamId} />
        ))}
        <FormAlert>{formError}</FormAlert>

        <div className="grid gap-4 sm:grid-cols-3">
          <FloatingField
            label="Project Name"
            required
            error={fieldErrors.name}
            className="sm:col-span-2"
          >
            {(field) => (
              <input
                {...field}
                name="name"
                maxLength={NAME_MAX}
                placeholder="Project Name"
                defaultValue={project?.name}
                className={FIELD}
              />
            )}
          </FloatingField>
          <FloatingField label="Priority" error={fieldErrors.priority}>
            {(field) => (
              <FloatingSelect
                {...field}
                name="priority"
                options={options.priority}
                defaultValue={project?.priorityValue ?? 'High'}
              />
            )}
          </FloatingField>
        </div>

        <FloatingField label="Description" required error={fieldErrors.description}>
          {(field) => (
            <textarea
              {...field}
              name="description"
              rows={2}
              placeholder="What is this project about?"
              defaultValue={project?.description}
              className={cx(FLOATING_CONTROL, 'resize-y py-3')}
            />
          )}
        </FloatingField>

        {teams.length > 0 ? (
          <GuestPicker
            label="Add Teams"
            name="teams"
            people={teams}
            defaultValues={teamIds}
            placeholder="@Team name"
            error={fieldErrors.teams}
          />
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingField label="Start Date" required error={fieldErrors.start_date}>
            {(field) => (
              <input
                {...field}
                type="date"
                name="start_date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className={FIELD}
              />
            )}
          </FloatingField>
          <FloatingField label="End Date" required error={fieldErrors.deadline}>
            {(field) => (
              <input
                {...field}
                type="date"
                name="deadline"
                min={startDate || undefined}
                defaultValue={project?.deadline ?? ''}
                className={FIELD}
              />
            )}
          </FloatingField>
        </div>

        {editing ? (
          <FloatingField label="Status" error={fieldErrors.status}>
            {(field) => (
              <FloatingSelect
                {...field}
                name="status"
                options={options.status}
                defaultValue={project.statusValue ?? 'Pending'}
              />
            )}
          </FloatingField>
        ) : (
          <FileDropzone label="Add Project Files" name="files" />
        )}

        <Button type="submit" disabled={pending} className="h-11 w-full rounded-full">
          {pending ? (editing ? 'Saving…' : 'Adding…') : editing ? 'Save Changes' : 'Add Project'}
        </Button>
      </fetcher.Form>
    </Dialog>
  )
}
