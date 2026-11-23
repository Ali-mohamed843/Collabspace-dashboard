import { ROUTES } from '@/app/routes'
import {
  Dialog,
  FormAlert,
  FormFooter,
  SelectField,
  TextField,
  Textarea,
  useSubmitFetcher,
} from '@/components/ui'

export function TaskFormDialog({ open, onClose, task, projectId, options, assignees }) {
  const editing = Boolean(task)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog open={open} onClose={onClose} title={editing ? 'Edit task' : 'New task'}>
      <fetcher.Form method="post" action={ROUTES.tasks} className="flex flex-col gap-4">
        <input type="hidden" name="intent" value={editing ? 'update' : 'create'} />
        <input type="hidden" name="projectId" value={projectId} />
        {editing ? <input type="hidden" name="taskId" value={task.id} /> : null}
        <FormAlert>{formError}</FormAlert>
        <TextField
          label="Task name"
          name="name"
          required
          maxLength={255}
          defaultValue={task?.title}
          error={fieldErrors.name}
        />
        <Textarea
          label="Description"
          name="description"
          defaultValue={task?.description}
          error={fieldErrors.description}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Priority"
            name="priority"
            options={options.priority}
            defaultValue={task?.priorityValue ?? 'Medium'}
            error={fieldErrors.priority}
          />
          <SelectField
            label="Status"
            name="status"
            options={options.status}
            defaultValue={task?.statusValue ?? 'Pending'}
            error={fieldErrors.status}
          />
          <TextField
            label="Due date"
            name="due_date"
            type="date"
            defaultValue={task?.dueDate ?? ''}
            error={fieldErrors.due_date}
          />
          <SelectField
            label="Assignee"
            name="assigned_to"
            options={assignees}
            defaultValue={task?.assigneeId ? String(task.assigneeId) : ''}
            error={fieldErrors.assigned_to}
          />
        </div>
        <FormFooter
          pending={pending}
          submitLabel={editing ? 'Save changes' : 'Create task'}
          onCancel={onClose}
        />
      </fetcher.Form>
    </Dialog>
  )
}
