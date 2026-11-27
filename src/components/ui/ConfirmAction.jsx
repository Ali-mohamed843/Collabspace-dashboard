import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Dialog } from '@/components/ui/Dialog'
import { FormAlert } from '@/components/ui/FormAlert'
import { FormFooter } from '@/components/ui/FormFooter'
import { IconButton } from '@/components/ui/IconButton'
import { useSubmitFetcher } from '@/components/ui/use-submit-fetcher'

export function ConfirmAction({
  label,
  title,
  description,
  confirmLabel = 'Delete',
  action,
  fields,
  icon = Trash2,
  triggerClassName,
  onDone,
}) {
  const [open, setOpen] = useState(false)
  const { fetcher, pending, formError } = useSubmitFetcher({
    onSuccess: (data) => {
      setOpen(false)
      onDone?.(data)
    },
  })

  return (
    <>
      <IconButton
        label={label}
        icon={icon}
        onClick={() => setOpen(true)}
        className={triggerClassName}
      />
      <Dialog open={open} title={title} onClose={() => setOpen(false)}>
        <fetcher.Form method="post" action={action} className="flex flex-col gap-4">
          {Object.entries(fields).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))}
          <p className="text-sm text-gray-600">{description}</p>
          <FormAlert>{formError}</FormAlert>
          <FormFooter
            pending={pending}
            submitLabel={confirmLabel}
            pendingLabel="Working…"
            variant="danger"
            onCancel={() => setOpen(false)}
          />
        </fetcher.Form>
      </Dialog>
    </>
  )
}
