import { KanbanColumn } from '@/features/tasks/components/KanbanColumn'

export function KanbanBoard({ columns, cardProps }) {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {columns.map((column) => (
        <KanbanColumn key={column.id} column={column} cardProps={cardProps} />
      ))}
    </div>
  )
}
