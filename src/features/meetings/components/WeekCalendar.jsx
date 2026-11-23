import { CalendarEvent } from '@/features/meetings/components/CalendarEvent'
import { cx } from '@/lib/classes'
import { formatDayNumber, formatWeekday } from '@/lib/format'

export function WeekCalendar({ week }) {
  return (
    <div className="grid grid-cols-calendar">
      <div />
      {week.days.map((day) => (
        <div
          key={day.dateKey}
          className={cx('border-b border-gray-100 py-3 text-center', day.isToday && 'bg-brand-50')}
        >
          <p className="text-xs text-gray-500">{formatWeekday(day.dateKey)}</p>
          <p
            className={cx(
              'mx-auto mt-1 grid size-8 place-items-center rounded-full text-sm font-semibold',
              day.isToday ? 'bg-brand-500 text-white' : 'text-gray-900',
            )}
          >
            {formatDayNumber(day.dateKey)}
          </p>
        </div>
      ))}
      <ol className="relative" aria-hidden="true">
        {week.hours.slice(0, -1).map((hour) => (
          <li key={hour} className="h-calendar-hour pr-2 text-right text-2xs text-gray-400">
            {`${hour}:00`}
          </li>
        ))}
      </ol>
      {week.days.map((day) => (
        <section
          key={day.dateKey}
          aria-label={`${formatWeekday(day.dateKey)} ${formatDayNumber(day.dateKey)}`}
          className={cx('relative border-l border-gray-100', day.isToday && 'bg-brand-50')}
        >
          {week.hours.slice(0, -1).map((hour) => (
            <div key={hour} className="h-calendar-hour border-b border-dashed border-gray-100" />
          ))}
          {day.events.map((event) => (
            <CalendarEvent key={event.id} event={event} positioned />
          ))}
        </section>
      ))}
    </div>
  )
}
