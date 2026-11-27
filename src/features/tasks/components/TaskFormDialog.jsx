import { ROUTES } from '@/app/routes'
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

const FIELD = cx(FLOATING_CONTROL, 'h-12')

export function TaskFormDialog({
  open,
  onClose,
  task,
  projectId,
  options,
  assignees,
  defaultStatus = 'Pending',
}) {
  const editing = Boolean(task)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog open={open} onClose={onClose} size="lg" title={editing ? 'Edit Task' : 'Create Task'}>
      <fetcher.Form
        noValidate
        method="post"
        action={ROUTES.tasks}
        encType="multipart/form-data"
        className="flex flex-col gap-5"
      >
        <input type="hidden" name="intent" value={editing ? 'update' : 'create'} />
        <input type="hidden" name="projectId" value={projectId} />
        {editing ? <input type="hidden" name="taskId" value={task.id} /> : null}
        <FormAlert>{formError}</FormAlert>

        <FloatingField label="Task Name" required error={fieldErrors.name}>
          {(field) => (
            <input
              {...field}
              name="name"
              maxLength={255}
              placeholder="Enter Task Name"
              defaultValue={task?.title}
              className={FIELD}
            />
          )}
        </FloatingField>

        <FloatingField label="Description" required error={fieldErrors.description}>
          {(field) => (
            <textarea
              {...field}
              name="description"
              rows={2}
              placeholder="What needs to be done?"
              defaultValue={task?.description}
              className={cx(FLOATING_CONTROL, 'resize-y py-3')}
            />
          )}
        </FloatingField>

        <div className="grid gap-4 sm:grid-cols-3">
          <FloatingField label="Priority" error={fieldErrors.priority}>
            {(field) => (
              <FloatingSelect
                {...field}
                name="priority"
                options={options.priority}
                defaultValue={task?.priorityValue ?? 'Medium'}
              />
            )}
          </FloatingField>
          <FloatingField label="Status" error={fieldErrors.status}>
            {(field) => (
              <FloatingSelect
                {...field}
                name="status"
                options={options.status}
                defaultValue={task?.statusValue ?? defaultStatus}
              />
            )}
          </FloatingField>
          <FloatingField label="End Date" required error={fieldErrors.due_date}>
            {(field) => (
              <input
                {...field}
                type="date"
                name="due_date"
                defaultValue={task?.dueDate ?? ''}
                className={FIELD}
              />
            )}
          </FloatingField>
        </div>

        <GuestPicker
          label="Add Guests"
          name="assigned_to"
          people={assignees}
          max={1}
          defaultValues={task?.assigneeId ? [task.assigneeId] : []}
          placeholder="@Name or email"
          error={fieldErrors.assigned_to}
        />

        {editing ? null : <FileDropzone label="Add Task Files" name="files" />}

        <Button type="submit" disabled={pending} className="h-11 w-full rounded-full">
          {pending ? 'Saving…' : editing ? 'Save Changes' : 'Create Task'}
        </Button>
      </fetcher.Form>
    </Dialog>
  )
}
