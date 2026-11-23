import { useState } from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import { Plus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, Card, PageHeader } from '@/components/ui'
import { DayList } from '@/features/meetings/components/DayList'
import { MeetingFormDialog } from '@/features/meetings/components/MeetingFormDialog'
import { WeekCalendar } from '@/features/meetings/components/WeekCalendar'
import { WeekToolbar } from '@/features/meetings/components/WeekToolbar'
import { getCurrentWeekStart, shiftWeek } from '@/features/meetings/meetings-selectors'
import { pluralize } from '@/lib/format'

export function MeetingsPage() {
  const { week, filters, projects } = useLoaderData()
  const { canManage } = useCurrentUser()
  const [, setSearchParams] = useSearchParams()
  const [scheduling, setScheduling] = useState(false)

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
        description={`${pluralize(week.total, 'meeting')} this week`}
        actions={
          canManage && projects.length > 0 ? (
            <Button onClick={() => setScheduling(true)}>
              <Plus className="size-4" aria-hidden="true" />
              Add Meeting
            </Button>
          ) : null
        }
      />
      <Card padded={false} className="overflow-hidden">
        <WeekToolbar
          label={week.label}
          projects={[{ value: '', label: 'All projects' }, ...projects]}
          projectId={filters.projectId}
          onProjectChange={(value) => setParam('project', value)}
          onPrevious={() => setParam('week', shiftWeek(week.weekStart, -1))}
          onNext={() => setParam('week', shiftWeek(week.weekStart, 1))}
          onToday={() => setParam('week', getCurrentWeekStart())}
        />
        <div className="hidden lg:block">
          <WeekCalendar week={week} />
        </div>
        <div className="lg:hidden">
          <DayList days={week.days} />
        </div>
      </Card>
      {canManage ? (
        <MeetingFormDialog
          key={scheduling ? 'open' : 'closed'}
          open={scheduling}
          onClose={() => setScheduling(false)}
          projects={projects}
          action={ROUTES.meetings}
          defaultDate={week.days.find((day) => day.isToday)?.dateKey ?? week.weekStart}
        />
      ) : null}
    </>
  )
}
