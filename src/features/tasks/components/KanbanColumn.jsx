import { useState } from 'react'
import { SOLID_TONES } from '@/components/ui/tones'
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
        'flex w-72 shrink-0 snap-start flex-col rounded-card bg-gray-100 p-3 transition-shadow lg:w-auto',
        over && 'ring-2 ring-brand-300',
      )}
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
              <TaskCard task={{ ...task, statusValue: column.apiValue }} {...cardProps} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-control border border-dashed border-gray-300 px-3 py-6 text-center text-xs text-gray-500">
          Drop tasks here
        </p>
      )}
    </section>
  )
}
