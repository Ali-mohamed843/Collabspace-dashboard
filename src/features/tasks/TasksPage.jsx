import { useDeferredValue, useState } from 'react'
import { SearchX } from 'lucide-react'
import { Card, EmptyState, PageHeader } from '@/components/ui'
import { KanbanBoard } from '@/features/tasks/components/KanbanBoard'
import { TaskFilters } from '@/features/tasks/components/TaskFilters'
import {
  getDefaultTaskFilters,
  getTaskBoard,
  getTaskFilterOptions,
} from '@/features/tasks/tasks-selectors'
import { pluralize } from '@/lib/format'

export function TasksPage() {
  const [filters, setFilters] = useState(getDefaultTaskFilters)
  const query = useDeferredValue(filters.query)
  const board = getTaskBoard({ ...filters, query })

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }))

  return (
    <>
      <PageHeader title="Tasks" description={pluralize(board.total, 'task')} />
      <TaskFilters filters={filters} options={getTaskFilterOptions()} onChange={updateFilter} />
      {board.total > 0 ? (
        <KanbanBoard columns={board.columns} />
      ) : (
        <Card>
          <EmptyState
            icon={SearchX}
            title="No tasks found"
            description="Try a different search or clear the filters."
          />
        </Card>
      )}
    </>
  )
}
