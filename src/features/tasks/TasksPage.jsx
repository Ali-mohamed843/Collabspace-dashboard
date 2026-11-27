import { useDeferredValue, useState } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { FolderPlus, Plus, SearchX } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, Card, EmptyState, FormAlert, PageHeader } from '@/components/ui'
import { KanbanBoard } from '@/features/tasks/components/KanbanBoard'
import { TaskFilterDrawer } from '@/features/tasks/components/TaskFilterDrawer'
import { TaskFilters } from '@/features/tasks/components/TaskFilters'
import { TaskFormDialog } from '@/features/tasks/components/TaskFormDialog'
import {
  countActiveFilters,
  getDefaultTaskFilters,
  getTaskBoard,
  getTaskFilterOptions,
  getTaskFormOptions,
} from '@/features/tasks/tasks-selectors'
import { useTaskMoves } from '@/features/tasks/use-task-moves'

const CLOSED = { open: false, task: null, status: 'Pending' }

export function TasksPage() {
  const { projects, projectId, cards, assignees } = useLoaderData()
  const user = useCurrentUser()
  const navigate = useNavigate()
  const [filters, setFilters] = useState(getDefaultTaskFilters)
  const [dialog, setDialog] = useState(CLOSED)
  const [filtering, setFiltering] = useState(false)
  const [drawerKey, setDrawerKey] = useState(0)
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

  const openCreate = (status = 'Pending') => setDialog({ open: true, task: null, status })

  return (
    <>
      <h1 className="sr-only">Tasks</h1>
      <TaskFilters
        query={filters.query}
        onQueryChange={(value) => setFilters((current) => ({ ...current, query: value }))}
        activeCount={countActiveFilters(filters)}
        onOpenFilters={() => {
          setDrawerKey((current) => current + 1)
          setFiltering(true)
        }}
        actions={
          user.canManage ? (
            <Button className="rounded-full px-5" onClick={() => openCreate()}>
              Create Task
              <Plus className="size-4" aria-hidden="true" />
            </Button>
          ) : null
        }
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
            onEdit: (task) => setDialog({ open: true, task, status: task.statusValue }),
            onAdd: user.canManage ? openCreate : null,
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
      <TaskFilterDrawer
        key={drawerKey}
        open={filtering}
        onClose={() => setFiltering(false)}
        filters={filters}
        defaults={getDefaultTaskFilters()}
        projectId={projectId}
        projects={projects}
        options={getTaskFilterOptions(assignees)}
        onApply={(nextFilters, nextProjectId) => {
          setFilters(nextFilters)
          setFiltering(false)
          if (nextProjectId !== projectId) navigate(ROUTES.projectBoard(nextProjectId))
        }}
      />
      {user.canManage ? (
        <TaskFormDialog
          key={`${dialog.task?.id ?? 'new'}-${dialog.status}`}
          open={dialog.open}
          onClose={() => setDialog(CLOSED)}
          task={dialog.task}
          defaultStatus={dialog.status}
          projectId={projectId}
          options={formOptions}
          assignees={assignees}
        />
      ) : null}
    </>
  )
}
