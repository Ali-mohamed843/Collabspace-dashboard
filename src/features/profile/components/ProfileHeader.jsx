import { CalendarDays, CircleCheck, Clock3 } from 'lucide-react'
import { Avatar, Card } from '@/components/ui'
import { formatMonthYear } from '@/lib/format'

export function ProfileHeader({ header }) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <Avatar user={header.user} size="lg" />
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{header.user.name}</h1>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
            <span>{header.user.role}</span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-4" aria-hidden="true" />
              Joined {formatMonthYear(header.joinedAt)}
            </span>
          </p>
        </div>
      </div>
      <dl className="grid w-full grid-cols-2 gap-4 sm:w-auto">
        <Card className="flex items-center gap-4 py-4">
          <div>
            <dt className="text-xs text-gray-500">Completed Tasks</dt>
            <dd className="text-2xl font-semibold text-gray-900">{header.completedTasks}</dd>
          </div>
          <CircleCheck className="ml-auto size-8 text-brand-500" aria-hidden="true" />
        </Card>
        <Card className="flex items-center gap-4 py-4">
          <div>
            <dt className="text-xs text-gray-500">Hours Worked</dt>
            <dd className="text-2xl font-semibold text-gray-900">{header.hoursWorked}</dd>
          </div>
          <Clock3 className="ml-auto size-8 text-pink-500" aria-hidden="true" />
        </Card>
      </dl>
    </header>
  )
}
