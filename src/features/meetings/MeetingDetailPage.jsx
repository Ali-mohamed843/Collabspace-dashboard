import { useState } from 'react'
import { Link, useLoaderData, useSearchParams } from 'react-router'
import { ChevronRight, Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { AvatarStack, Badge, Button, Card, ConfirmAction, Tabs } from '@/components/ui'
import { MeetingFormDialog } from '@/features/meetings/components/MeetingFormDialog'
import { MeetingStage } from '@/features/meetings/components/MeetingStage'
import { MeetingTabPanel } from '@/features/meetings/components/MeetingTabPanel'
import {
  getMeetingDetailTabs,
  getPriorityOptions,
  resolveMeetingDetailTab,
  getDurationOptions,
} from '@/features/meetings/meetings-selectors'
import { formatLongDate, formatTime } from '@/lib/format'

export function MeetingDetailPage() {
  const { meeting } = useLoaderData()
  const { canManage } = useCurrentUser()
  const [searchParams, setSearchParams] = useSearchParams()
  const [editing, setEditing] = useState(false)
  const tab = resolveMeetingDetailTab(searchParams.get('tab'))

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
          <Link to={ROUTES.project(meeting.projectId)}>
            <Badge tone="brand">{meeting.projectName}</Badge>
          </Link>
          <Badge tone={meeting.status.tone}>{meeting.status.label}</Badge>
          <AvatarStack users={meeting.attendees} max={5} />
          {canManage ? (
            <div className="ml-auto flex items-center gap-1">
              <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
                <Pencil className="size-3.5" aria-hidden="true" />
                Edit
              </Button>
              <ConfirmAction
                label={`Delete ${meeting.title}`}
                title="Delete meeting?"
                description={`"${meeting.title}" and its summary will be deleted for everyone.`}
                action={ROUTES.meeting(meeting.id)}
                fields={{ intent: 'delete', meetingId: meeting.id }}
              />
            </div>
          ) : null}
        </div>
        <p className="mt-1 text-sm text-gray-500">
          {formatLongDate(meeting.startsAt)} · {formatTime(meeting.startsAt)} –{' '}
          {formatTime(meeting.endsAt)}
          {meeting.creatorName ? ` · Organised by ${meeting.creatorName}` : ''}
        </p>
      </header>
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MeetingStage
            attendees={meeting.attendees}
            joinUrl={meeting.joinUrl}
            title={meeting.title}
          />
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
          <MeetingTabPanel
            tab={tab}
            meeting={meeting}
            canManage={canManage}
            priorityOptions={getPriorityOptions()}
          />
        </Card>
      </div>
      {canManage ? (
        <MeetingFormDialog
          key={editing ? 'editing' : 'idle'}
          open={editing}
          onClose={() => setEditing(false)}
          meeting={meeting}
          projects={[{ value: String(meeting.projectId), label: meeting.projectName }]}
          durations={getDurationOptions()}
          action={ROUTES.meeting(meeting.id)}
        />
      ) : null}
    </>
  )
}
