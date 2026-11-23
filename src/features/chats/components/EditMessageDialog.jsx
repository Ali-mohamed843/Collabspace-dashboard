import { Dialog, FormAlert, FormFooter, Textarea, useSubmitFetcher } from '@/components/ui'

export function EditMessageDialog({ message, onClose }) {
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog open={Boolean(message)} onClose={onClose} title="Edit message">
      {message ? (
        <fetcher.Form method="post" className="flex flex-col gap-4">
          <input type="hidden" name="intent" value="edit" />
          <input type="hidden" name="messageId" value={message.id} />
          <FormAlert>{formError}</FormAlert>
          <Textarea
            label="Message"
            name="message"
            required
            defaultValue={message.text}
            error={fieldErrors.message}
          />
          <FormFooter pending={pending} submitLabel="Save" onCancel={onClose} />
        </fetcher.Form>
      ) : null}
    </Dialog>
  )
}
