import { Link, useParams, useSearchParams } from 'react-router'
import { CalendarX, ChevronRight } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge, Card, EmptyState, Tabs, buttonStyles } from '@/components/ui'
import { MeetingStage } from '@/features/meetings/components/MeetingStage'
import { MeetingTabPanel } from '@/features/meetings/components/MeetingTabPanel'
import {
  getMeetingDetail,
  getMeetingDetailTabs,
  resolveMeetingDetailTab,
} from '@/features/meetings/meetings-selectors'
import { formatLongDate, formatTime } from '@/lib/format'

export function MeetingDetailPage() {
  const { meetingId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const meeting = getMeetingDetail(meetingId)
  const tab = resolveMeetingDetailTab(searchParams.get('tab'))

  if (!meeting) {
    return (
      <EmptyState
        icon={CalendarX}
        title="Meeting not found"
        description="This meeting does not exist or was cancelled."
        action={
          <Link to={ROUTES.meetings} className={buttonStyles()}>
            Back to meetings
          </Link>
        }
      />
    )
  }

  return (
    <>
      <header className="mb-5">
        <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 text-xs text-gray-500">
          <Link to={ROUTES.meetings} className="hover:text-gray-800">
            Meetings
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-gray-800">
            {meeting.title}
          </span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold text-gray-900">{meeting.title}</h1>
          <Badge tone="brand">{meeting.projectName}</Badge>
          <AvatarStack users={meeting.attendees} max={5} />
        </div>
        <p className="mt-1 text-sm text-gray-500">
          {formatLongDate(meeting.startsAt)} · {formatTime(meeting.startsAt)} –{' '}
          {formatTime(meeting.endsAt)}
        </p>
      </header>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MeetingStage attendees={meeting.attendees} />
        </div>
        <Card className="lg:col-span-2">
          <div className="mb-4">
            <Tabs
              label="Meeting details"
              items={getMeetingDetailTabs()}
              value={tab}
              onChange={(value) => setSearchParams({ tab: value }, { replace: true })}
            />
          </div>
          <MeetingTabPanel tab={tab} meeting={meeting} />
        </Card>
      </div>
    </>
  )
}
