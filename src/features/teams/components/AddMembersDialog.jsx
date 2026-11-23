import {
  CheckboxGroup,
  Dialog,
  FormAlert,
  FormFooter,
  SelectField,
  useSubmitFetcher,
} from '@/components/ui'

export function AddMembersDialog({ open, onClose, teamId, candidates, roles }) {
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog open={open} onClose={onClose} size="lg" title="Add members">
      <fetcher.Form method="post" className="flex flex-col gap-5">
        <input type="hidden" name="intent" value="add-members" />
        <input type="hidden" name="teamId" value={teamId} />
        <FormAlert>{formError}</FormAlert>
        <SelectField
          label="Role in the team"
          name="role_in_team"
          options={roles.options}
          defaultValue={roles.defaultRole}
          error={fieldErrors.members}
        />
        <CheckboxGroup
          legend="People"
          name="members"
          people={candidates}
          emptyText="Everyone you can see is already in this team."
        />
        <FormFooter
          pending={pending}
          submitLabel="Add members"
          pendingLabel="Adding…"
          onCancel={onClose}
        />
      </fetcher.Form>
    </Dialog>
  )
}
