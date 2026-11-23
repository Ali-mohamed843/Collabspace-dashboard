import { Dialog, FormAlert, FormFooter, Textarea, useSubmitFetcher } from '@/components/ui'

const joinLines = (items) => items.join('\n')

export function EditSummaryDialog({ open, onClose, meetingId, summary }) {
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Edit summary"
      description="One item per line in each list."
    >
      <fetcher.Form method="post" className="flex flex-col gap-4">
        <input type="hidden" name="intent" value="update-summary" />
        <input type="hidden" name="meetingId" value={meetingId} />
        <input
          type="hidden"
          name="actionItemsSource"
          value={JSON.stringify(summary.actionItemsSource)}
        />
        <FormAlert>{formError}</FormAlert>
        <Textarea
          label="Summary"
          name="summary"
          rows={4}
          required
          defaultValue={summary.text}
          error={fieldErrors.summary}
        />
        <Textarea
          label="Decisions"
          name="decisions_made"
          defaultValue={joinLines(summary.decisions)}
          error={fieldErrors.decisions_made}
        />
        <Textarea
          label="Action items"
          name="action_items"
          defaultValue={joinLines(summary.actionItemTitles)}
          error={fieldErrors.action_items}
        />
        <Textarea
          label="Next steps"
          name="next_steps"
          defaultValue={joinLines(summary.nextSteps)}
          error={fieldErrors.next_steps}
        />
        <Textarea
          label="Risks"
          name="risks"
          defaultValue={joinLines(summary.risks)}
          error={fieldErrors.risks}
        />
        <FormFooter pending={pending} submitLabel="Save summary" onCancel={onClose} />
      </fetcher.Form>
    </Dialog>
  )
}
