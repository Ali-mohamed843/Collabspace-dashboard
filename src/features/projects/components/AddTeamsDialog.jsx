import { ROUTES } from '@/app/routes'
import { CheckboxGroup, Dialog, FormAlert, FormFooter, useSubmitFetcher } from '@/components/ui'

export function AddTeamsDialog({ open, onClose, projectId, teams }) {
  const { fetcher, pending, formError } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog open={open} onClose={onClose} title="Add teams to this project">
      <fetcher.Form
        method="post"
        action={ROUTES.project(projectId)}
        className="flex flex-col gap-4"
      >
        <input type="hidden" name="intent" value="assign-teams" />
        <input type="hidden" name="projectId" value={projectId} />
        <FormAlert>{formError}</FormAlert>
        <CheckboxGroup legend="Teams" name="teams" people={teams} />
        <FormFooter pending={pending} submitLabel="Add teams" onCancel={onClose} />
      </fetcher.Form>
    </Dialog>
  )
}
