import { CalendarEvent } from '@/features/meetings/components/CalendarEvent'
import { cx } from '@/lib/classes'
import { formatLongDate } from '@/lib/format'

export function DayList({ days }) {
  return (
    <ol className="flex flex-col divide-y divide-gray-100">
      {days.map((day) => (
        <li key={day.dateKey} className="p-4">
          <h3
            className={cx(
              'mb-2 text-sm font-semibold',
              day.isToday ? 'text-brand-600' : 'text-gray-900',
            )}
          >
            {formatLongDate(day.dateKey)}
            {day.isToday ? ' · Today' : ''}
          </h3>
          {day.events.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {day.events.map((event) => (
                <li key={event.id}>
                  <CalendarEvent event={event} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-gray-500">No meetings</p>
          )}
        </li>
      ))}
    </ol>
  )
}
