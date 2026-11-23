import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, Card, PageHeader } from '@/components/ui'
import { DayList } from '@/features/meetings/components/DayList'
import { WeekCalendar } from '@/features/meetings/components/WeekCalendar'
import { WeekToolbar } from '@/features/meetings/components/WeekToolbar'
import {
  getCalendarViews,
  getCurrentWeekStart,
  getWeek,
  shiftWeek,
} from '@/features/meetings/meetings-selectors'

export function MeetingsPage() {
  const [weekStart, setWeekStart] = useState(getCurrentWeekStart)
  const week = getWeek(weekStart)

  return (
    <>
      <PageHeader
        title="Meetings"
        actions={
          <Button disabled title="Scheduling meetings is coming soon">
            <Plus className="size-4" aria-hidden="true" />
            Add Meeting
          </Button>
        }
      />
      <Card padded={false} className="overflow-hidden">
        <WeekToolbar
          label={week.label}
          views={getCalendarViews()}
          onPrevious={() => setWeekStart((current) => shiftWeek(current, -1))}
          onNext={() => setWeekStart((current) => shiftWeek(current, 1))}
          onToday={() => setWeekStart(getCurrentWeekStart())}
        />
        <div className="hidden lg:block">
          <WeekCalendar week={week} />
        </div>
        <div className="lg:hidden">
          <DayList days={week.days} />
        </div>
      </Card>
    </>
  )
}
