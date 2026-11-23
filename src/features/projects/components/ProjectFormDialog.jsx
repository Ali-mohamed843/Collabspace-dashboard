import { useState } from 'react'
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
import { FormSection } from '@/features/projects/components/FormSection'

const NAME_MAX = 255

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
      title={editing ? 'Edit project' : 'New project'}
      description={
        editing
          ? 'Changes are visible to everyone on the project.'
          : 'Set the basics now. You can change everything later.'
      }
    >
      <fetcher.Form method="post" action={action} className="flex flex-col gap-6">
        <input type="hidden" name="intent" value={editing ? 'update' : 'create'} />
        {editing ? <input type="hidden" name="projectId" value={project.id} /> : null}
        {teamIds.map((teamId) => (
          <input key={teamId} type="hidden" name="previousTeams" value={teamId} />
        ))}
        <FormAlert>{formError}</FormAlert>

        <FormSection title="Details">
          <TextField
            label="Project name *"
            name="name"
            required
            maxLength={NAME_MAX}
            placeholder="e.g. Customer Portal Redesign"
            defaultValue={project?.name}
            error={fieldErrors.name}
          />
          <Textarea
            label="Description"
            name="description"
            rows={3}
            placeholder="What is this project about and what does done look like?"
            defaultValue={project?.description}
            error={fieldErrors.description}
          />
        </FormSection>

        <FormSection title="Schedule">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Start date"
              name="start_date"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              error={fieldErrors.start_date}
            />
            <TextField
              label="Deadline"
              name="deadline"
              type="date"
              min={startDate || undefined}
              defaultValue={project?.deadline ?? ''}
              error={fieldErrors.deadline}
            />
          </div>
        </FormSection>

        <FormSection title="Priority & status">
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Priority"
              name="priority"
              options={options.priority}
              defaultValue={project?.priorityValue ?? 'Medium'}
              error={fieldErrors.priority}
            />
            <SelectField
              label="Status"
              name="status"
              options={options.status}
              defaultValue={project?.statusValue ?? 'Pending'}
              error={fieldErrors.status}
            />
          </div>
        </FormSection>

        {teams.length > 0 ? (
          <FormSection title="Teams">
            <CheckboxGroup
              legend="Assign teams"
              name="teams"
              people={teams}
              defaultValues={teamIds}
              hint="Members of the selected teams can see and work on this project."
              error={fieldErrors.teams}
            />
          </FormSection>
        ) : null}

        <FormFooter
          pending={pending}
          submitLabel={editing ? 'Save changes' : 'Create project'}
          pendingLabel={editing ? 'Saving…' : 'Creating…'}
          onCancel={onClose}
        />
      </fetcher.Form>
    </Dialog>
  )
}
