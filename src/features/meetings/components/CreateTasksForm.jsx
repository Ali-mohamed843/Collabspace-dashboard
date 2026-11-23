import { ListPlus } from 'lucide-react'
import { Button, FormAlert, SelectField, TextField, useSubmitFetcher } from '@/components/ui'
import { pluralize } from '@/lib/format'

const createdCount = (data) => {
  const created = data?.created
  if (Array.isArray(created)) return created.length
  if (Array.isArray(created?.tasks)) return created.tasks.length
  return created?.created_count ?? created?.count ?? null
}

export function CreateTasksForm({ meetingId, itemsCount, priorityOptions }) {
  const { fetcher, pending, formError } = useSubmitFetcher()
  const count = fetcher.state === 'idle' && fetcher.data?.ok ? createdCount(fetcher.data) : null

  return (
    <fetcher.Form
      method="post"
      className="flex flex-col gap-3 rounded-control border border-gray-100 bg-gray-50 p-3"
    >
      <input type="hidden" name="intent" value="create-tasks" />
      <input type="hidden" name="meetingId" value={meetingId} />
      <p className="text-sm font-medium text-gray-700">
        Turn {pluralize(itemsCount, 'action item')} into tasks
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <SelectField
          label="Default priority"
          name="priority"
          options={priorityOptions}
          defaultValue="Medium"
        />
        <TextField label="Default due date" name="due_date" type="date" />
      </div>
      <FormAlert>{formError}</FormAlert>
      {fetcher.state === 'idle' && fetcher.data?.ok ? (
        <FormAlert tone="success">
          {count === null
            ? 'Tasks created on the project board.'
            : `${pluralize(count, 'task')} created on the project board.`}
        </FormAlert>
      ) : null}
      <Button type="submit" variant="secondary" size="sm" disabled={pending} className="self-start">
        <ListPlus className="size-4" aria-hidden="true" />
        {pending ? 'Creating…' : 'Create tasks'}
      </Button>
    </fetcher.Form>
  )
}
