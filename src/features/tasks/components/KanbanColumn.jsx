import { SOLID_TONES } from '@/components/ui/tones'
import { TaskCard } from '@/features/tasks/components/TaskCard'
import { cx } from '@/lib/classes'

export function KanbanColumn({ column }) {
  const headingId = `column-${column.id}`

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-72 shrink-0 snap-start flex-col rounded-card bg-gray-100 p-3 lg:w-auto"
    >
      <header className="mb-3 flex items-center gap-2 px-1">
        <span className={cx('size-2 rounded-full', SOLID_TONES[column.tone])} aria-hidden="true" />
        <h2 id={headingId} className="text-sm font-semibold text-gray-900">
          {column.label}
        </h2>
        <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-gray-600">
          {column.cards.length}
        </span>
      </header>
      {column.cards.length > 0 ? (
        <ul className="flex flex-col gap-2.5">
          {column.cards.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-control border border-dashed border-gray-300 px-3 py-6 text-center text-xs text-gray-500">
          No tasks
        </p>
      )}
    </section>
  )
}
