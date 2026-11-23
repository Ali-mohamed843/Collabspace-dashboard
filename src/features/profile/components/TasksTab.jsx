import { TaskColumn } from '@/features/profile/components/TaskColumn'

export function TasksTab({ lists }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <TaskColumn title="To do" tone="neutral" tasks={lists.todo} emptyText="Nothing left to do." />
      <TaskColumn
        title="Done"
        tone="success"
        tasks={lists.done}
        emptyText="No finished tasks yet."
      />
    </div>
  )
}
