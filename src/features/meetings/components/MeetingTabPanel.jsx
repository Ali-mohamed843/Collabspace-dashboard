import { AttendancePanel } from '@/features/meetings/components/AttendancePanel'
import { SummaryPanel } from '@/features/meetings/components/SummaryPanel'

export function MeetingTabPanel({ tab, meeting, canManage, priorityOptions }) {
  return (
    <div role="tabpanel">
      {tab === 'summary' ? (
        <SummaryPanel meeting={meeting} canManage={canManage} priorityOptions={priorityOptions} />
      ) : null}
      {tab === 'agenda' ? (
        <p className="text-sm leading-6 whitespace-pre-line text-gray-700">
          {meeting.description || 'No agenda was added for this meeting.'}
        </p>
      ) : null}
      {tab === 'attendees' ? <AttendancePanel meeting={meeting} canManage={canManage} /> : null}
    </div>
  )
}
