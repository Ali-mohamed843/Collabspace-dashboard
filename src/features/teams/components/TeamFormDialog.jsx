import {
  Dialog,
  FormAlert,
  FormFooter,
  TextField,
  Textarea,
  useSubmitFetcher,
} from '@/components/ui'

export function TeamFormDialog({ open, onClose, team, action }) {
  const editing = Boolean(team)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={editing ? 'Edit team' : 'New team'}
      description={editing ? undefined : 'You will be added as the Team Lead. Add members next.'}
    >
      <fetcher.Form method="post" action={action} className="flex flex-col gap-4">
        <input type="hidden" name="intent" value={editing ? 'update' : 'create'} />
        {editing ? <input type="hidden" name="teamId" value={team.id} /> : null}
        <FormAlert>{formError}</FormAlert>
        <TextField
          label="Team name *"
          name="name"
          required
          maxLength={255}
          placeholder="e.g. Mobile Team"
          defaultValue={team?.name}
          error={fieldErrors.name}
        />
        <Textarea
          label="Description"
          name="description"
          maxLength={1000}
          placeholder="What does this team own?"
          defaultValue={team?.description}
          error={fieldErrors.description}
        />
        <FormFooter
          pending={pending}
          submitLabel={editing ? 'Save changes' : 'Create team'}
          pendingLabel={editing ? 'Saving…' : 'Creating…'}
          onCancel={onClose}
        />
      </fetcher.Form>
    </Dialog>
  )
}
