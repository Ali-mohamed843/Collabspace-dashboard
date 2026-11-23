import { useState } from 'react'
import { Pencil, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui'
import { CreateTasksForm } from '@/features/meetings/components/CreateTasksForm'
import { EditSummaryDialog } from '@/features/meetings/components/EditSummaryDialog'
import { GenerateSummaryForm } from '@/features/meetings/components/GenerateSummaryForm'
import { SummarySection } from '@/features/meetings/components/SummarySection'

export function SummaryPanel({ meeting, canManage, priorityOptions }) {
  const [editing, setEditing] = useState(false)
  const { summary } = meeting

  if (!summary) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-sm text-gray-500">No summary yet for this meeting.</p>
        {canManage ? <GenerateSummaryForm meetingId={meeting.id} /> : null}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-base font-semibold text-gray-900">
          <Sparkles className="size-4 text-brand-500" aria-hidden="true" />
          {summary.generatedByAi ? 'AI Generated Summary' : 'Summary'}
        </h3>
        {canManage ? (
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
            <Pencil className="size-3.5" aria-hidden="true" />
            Edit
          </Button>
        ) : null}
      </div>
      <p className="text-sm leading-6 whitespace-pre-line text-gray-700">{summary.text}</p>
      <SummarySection title="Decisions" items={summary.decisions} />
      <SummarySection title="Action items" items={summary.actionItems} />
      <SummarySection title="Assigned" items={summary.assignedTasks} />
      <SummarySection title="Next steps" items={summary.nextSteps} />
      <SummarySection title="Risks" items={summary.risks} />
      {canManage && summary.actionItems.length > 0 ? (
        <CreateTasksForm
          meetingId={meeting.id}
          itemsCount={summary.actionItems.length}
          priorityOptions={priorityOptions}
        />
      ) : null}
      {canManage ? (
        <details className="rounded-control border border-gray-100 p-3">
          <summary className="cursor-pointer text-sm font-medium text-gray-700">
            Regenerate from new notes
          </summary>
          <div className="mt-3">
            <GenerateSummaryForm meetingId={meeting.id} regenerate />
          </div>
        </details>
      ) : null}
      {canManage ? (
        <EditSummaryDialog
          open={editing}
          onClose={() => setEditing(false)}
          meetingId={meeting.id}
          summary={summary}
        />
      ) : null}
    </div>
  )
}
