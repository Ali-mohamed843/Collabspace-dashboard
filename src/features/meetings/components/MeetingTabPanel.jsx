import { Sparkles } from 'lucide-react'
import { MemberList } from '@/components/ui'
import { BulletList } from '@/features/meetings/components/BulletList'

const PANELS = {
  summary: (meeting) => (
    <>
      <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-gray-900">
        <Sparkles className="size-4 text-brand-500" aria-hidden="true" />
        AI Generated Summary
      </h3>
      <p className="mb-2 text-sm font-medium text-gray-700">Key points</p>
      <BulletList items={meeting.keyPoints} />
    </>
  ),
  agenda: (meeting) => <BulletList items={meeting.agenda} />,
  attendees: (meeting) => <MemberList members={meeting.attendees} />,
}

export function MeetingTabPanel({ tab, meeting }) {
  return <div role="tabpanel">{PANELS[tab](meeting)}</div>
}
