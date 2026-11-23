import { KanbanColumn } from '@/features/tasks/components/KanbanColumn'

export function KanbanBoard({ columns, cardProps }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
      <div className="flex snap-x snap-mandatory items-start gap-4 lg:grid lg:grid-cols-4">
        {columns.map((column) => (
          <KanbanColumn key={column.id} column={column} cardProps={cardProps} />
        ))}
      </div>
    </div>
  )
}
