import { Button } from '@/components/ui/Button'

export function FormFooter({
  pending,
  submitLabel,
  pendingLabel = 'Saving…',
  onCancel,
  variant = 'primary',
}) {
  return (
    <div className="sticky bottom-0 -mx-5 mt-2 -mb-6 flex justify-end gap-2 border-t border-gray-100 bg-surface px-5 py-4">
      <Button variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" variant={variant} disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </Button>
    </div>
  )
}
