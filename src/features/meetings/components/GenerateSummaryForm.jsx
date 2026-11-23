import { Sparkles } from 'lucide-react'
import { Button, FormAlert, Textarea, useSubmitFetcher } from '@/components/ui'

export function GenerateSummaryForm({ meetingId, regenerate }) {
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher()

  return (
    <fetcher.Form method="post" className="flex flex-col gap-3">
      <input type="hidden" name="intent" value="generate-summary" />
      <input type="hidden" name="meetingId" value={meetingId} />
      <Textarea
        label="Meeting notes or transcript"
        name="notes"
        rows={5}
        required={!regenerate}
        placeholder="Paste what was discussed. The AI turns it into a summary, decisions and action items."
        error={fieldErrors.transcript ?? fieldErrors.notes}
      />
      <FormAlert>{formError}</FormAlert>
      <Button type="submit" disabled={pending} className="self-start">
        <Sparkles className="size-4" aria-hidden="true" />
        {pending ? 'Summarizing…' : regenerate ? 'Regenerate summary' : 'Generate AI summary'}
      </Button>
    </fetcher.Form>
  )
}
