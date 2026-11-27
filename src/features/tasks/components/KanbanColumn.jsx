import { useState } from 'react'
import { Plus } from 'lucide-react'
import { SOLID_TONES, TINT_TONES } from '@/components/ui/tones'
import { TaskCard } from '@/features/tasks/components/TaskCard'
import { cx } from '@/lib/classes'

export function KanbanColumn({ column, cardProps }) {
  const [over, setOver] = useState(false)
  const headingId = `column-${column.id}`

  return (
    <section
      aria-labelledby={headingId}
      onDragOver={(event) => {
        event.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault()
        setOver(false)
        const taskId = Number(event.dataTransfer.getData('text/plain'))
        if (taskId) cardProps.onMove(taskId, column.apiValue)
      }}
      className={cx(
        'flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-card border border-gray-100 bg-surface shadow-card transition-shadow lg:w-auto',
        over && 'ring-2 ring-brand-300',
      )}
    >
      <header className={cx('flex items-center gap-2 px-4 py-3.5', TINT_TONES[column.tone])}>
        <span
          className={cx('size-1.5 rounded-full', SOLID_TONES[column.tone])}
          aria-hidden="true"
        />
        <h2 id={headingId} className="text-sm font-semibold text-gray-900">
          {column.label}
        </h2>
        <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-gray-600">
          {column.cards.length}
        </span>
      </header>
      <div className="flex flex-1 flex-col gap-3 p-3">
        {cardProps.onAdd ? (
          <button
            type="button"
            onClick={() => cardProps.onAdd(column.apiValue)}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-dashed border-brand-400 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-50"
          >
            Add Task
            <Plus className="size-4" aria-hidden="true" />
          </button>
        ) : null}
        {column.cards.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {column.cards.map((task) => (
              <li key={task.id}>
                <TaskCard task={{ ...task, statusValue: column.apiValue }} {...cardProps} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-control border border-dashed border-gray-200 px-3 py-6 text-center text-xs text-gray-500">
            Drop tasks here
          </p>
        )}
      </div>
    </section>
  )
}
