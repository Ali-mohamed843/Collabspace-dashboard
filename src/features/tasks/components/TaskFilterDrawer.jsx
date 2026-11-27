import { useState } from 'react'
import { Button, Drawer, SelectField, TextField } from '@/components/ui'

export function TaskFilterDrawer({
  open,
  onClose,
  filters,
  defaults,
  projectId,
  projects,
  options,
  onApply,
}) {
  const [draft, setDraft] = useState({ ...filters, projectId })
  const set = (key) => (event) => setDraft((current) => ({ ...current, [key]: event.target.value }))
  const apply = (next) => {
    const { projectId: nextProjectId, ...nextFilters } = next
    onApply({ ...nextFilters, query: filters.query }, nextProjectId)
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Filter tasks"
      description="Narrow your list using one or more criteria."
      footer={
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            className="h-11"
            onClick={() => apply({ ...defaults, projectId: draft.projectId })}
          >
            Reset
          </Button>
          <Button className="h-11" onClick={() => apply(draft)}>
            Apply filters
          </Button>
        </div>
      }
    >
      <form
        className="flex flex-col gap-5"
        onSubmit={(event) => {
          event.preventDefault()
          apply(draft)
        }}
      >
        <SelectField
          label="Project"
          options={projects}
          value={draft.projectId}
          onChange={set('projectId')}
        />
        <SelectField
          label="Status"
          options={options.status}
          value={draft.status}
          onChange={set('status')}
        />
        <SelectField
          label="Priority"
          options={options.priority}
          value={draft.priority}
          onChange={set('priority')}
        />
        <SelectField
          label="Assignee"
          options={options.assignee}
          value={draft.assignee}
          onChange={set('assignee')}
        />
        <TextField label="Due date" type="date" value={draft.dueDate} onChange={set('dueDate')} />
        <SelectField
          label="Overdue"
          options={options.overdue}
          value={draft.overdue}
          onChange={set('overdue')}
        />
      </form>
    </Drawer>
  )
}
