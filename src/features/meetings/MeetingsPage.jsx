import { useState } from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import { Plus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, Card, LiveSearchInput, PageHeader } from '@/components/ui'
import { DayList } from '@/features/meetings/components/DayList'
import { MeetingFormDialog } from '@/features/meetings/components/MeetingFormDialog'
import { WeekCalendar } from '@/features/meetings/components/WeekCalendar'
import { WeekToolbar } from '@/features/meetings/components/WeekToolbar'
import {
  findMeetings,
  getCurrentWeekStart,
  shiftWeek,
  getDurationOptions,
} from '@/features/meetings/meetings-selectors'
import { pluralize } from '@/lib/format'

export function MeetingsPage() {
  const { week, filters, projects, meetings } = useLoaderData()
  const { canManage } = useCurrentUser()
  const [, setSearchParams] = useSearchParams()
  const [scheduling, setScheduling] = useState(false)
  const [query, setQuery] = useState('')
  const found = findMeetings(meetings, query)

  const setParam = (key, value) =>
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })

  return (
    <>
      <PageHeader
        title="Meetings"
        description={
          found
            ? `${pluralize(found.total, 'meeting')} matching "${query}"`
            : `${pluralize(week.total, 'meeting')} this week`
        }
        actions={
          canManage && projects.length > 0 ? (
            <Button className="rounded-full px-5" onClick={() => setScheduling(true)}>
              Add Meeting
              <Plus className="size-4" aria-hidden="true" />
            </Button>
          ) : null
        }
      />
      <Card padded={false} className="overflow-hidden">
        <div className="border-b border-gray-100 px-4 pt-4">
          <LiveSearchInput
            label="Search all meetings"
            value={query}
            onSearch={setQuery}
            className="w-full sm:w-72"
          />
        </div>
        <WeekToolbar
          label={week.label}
          projects={[{ value: '', label: 'All projects' }, ...projects]}
          projectId={filters.projectId}
          onProjectChange={(value) => setParam('project', value)}
          onPrevious={() => setParam('week', shiftWeek(week.weekStart, -1))}
          onNext={() => setParam('week', shiftWeek(week.weekStart, 1))}
          onToday={() => setParam('week', getCurrentWeekStart())}
        />
        {found ? (
          found.total > 0 ? (
            <DayList days={found.days} />
          ) : (
            <p className="px-4 py-12 text-center text-sm text-gray-500">
              No meetings match "{query}".
            </p>
          )
        ) : (
          <>
            <div className="hidden lg:block">
              <WeekCalendar week={week} />
            </div>
            <div className="lg:hidden">
              <DayList days={week.days} />
            </div>
          </>
        )}
      </Card>
      {canManage ? (
        <MeetingFormDialog
          key={scheduling ? 'open' : 'closed'}
          open={scheduling}
          onClose={() => setScheduling(false)}
          projects={projects}
          durations={getDurationOptions()}
          action={ROUTES.meetings}
          defaultDate={week.days.find((day) => day.isToday)?.dateKey ?? week.weekStart}
        />
      ) : null}
    </>
  )
}
