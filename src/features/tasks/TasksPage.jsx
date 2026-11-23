import { useDeferredValue, useState } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { FolderPlus, Plus, SearchX } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, Card, EmptyState, FormAlert, PageHeader } from '@/components/ui'
import { KanbanBoard } from '@/features/tasks/components/KanbanBoard'
import { TaskFilters } from '@/features/tasks/components/TaskFilters'
import { TaskFormDialog } from '@/features/tasks/components/TaskFormDialog'
import {
  getDefaultTaskFilters,
  getTaskBoard,
  getTaskFilterOptions,
  getTaskFormOptions,
} from '@/features/tasks/tasks-selectors'
import { useTaskMoves } from '@/features/tasks/use-task-moves'
import { pluralize } from '@/lib/format'

const CLOSED = { open: false, task: null }

export function TasksPage() {
  const { projects, projectId, cards, assignees } = useLoaderData()
  const user = useCurrentUser()
  const navigate = useNavigate()
  const [filters, setFilters] = useState(getDefaultTaskFilters)
  const [dialog, setDialog] = useState(CLOSED)
  const query = useDeferredValue(filters.query)
  const { moves, moveTask, failed } = useTaskMoves()
  const formOptions = getTaskFormOptions()
  const board = getTaskBoard(cards, { ...filters, query }, { userId: user.id, moves })

  if (!projectId) {
    return (
      <>
        <PageHeader title="Tasks" />
        <Card>
          <EmptyState
            icon={FolderPlus}
            title="No projects yet"
            description="Tasks live inside projects. Create or join a project first."
          />
        </Card>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Tasks"
        description={pluralize(board.total, 'task')}
        actions={
          user.canManage ? (
            <Button onClick={() => setDialog({ open: true, task: null })}>
              <Plus className="size-4" aria-hidden="true" />
              New task
            </Button>
          ) : null
        }
      />
      <TaskFilters
        filters={filters}
        options={getTaskFilterOptions()}
        projects={projects}
        projectId={projectId}
        onChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
        onProjectChange={(value) => navigate(ROUTES.projectBoard(value))}
      />
      {failed ? (
        <div className="mb-4">
          <FormAlert>A task couldn't be moved. It's back in its previous column.</FormAlert>
        </div>
      ) : null}
      {board.total > 0 || cards.length === 0 ? (
        <KanbanBoard
          columns={board.columns}
          cardProps={{
            statusOptions: formOptions.status,
            canManage: user.canManage,
            onMove: moveTask,
            onEdit: (task) => setDialog({ open: true, task }),
          }}
        />
      ) : (
        <Card>
          <EmptyState
            icon={SearchX}
            title="No tasks found"
            description="Try a different search or clear the filters."
          />
        </Card>
      )}
      {user.canManage ? (
        <TaskFormDialog
          key={dialog.task?.id ?? 'new'}
          open={dialog.open}
          onClose={() => setDialog(CLOSED)}
          task={dialog.task}
          projectId={projectId}
          options={formOptions}
          assignees={assignees}
        />
      ) : null}
    </>
  )
}
