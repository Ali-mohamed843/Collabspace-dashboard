import { Mail, LockKeyhole, UserRound } from 'lucide-react'
import {
  Dialog,
  FormAlert,
  FormFooter,
  SelectField,
  TextField,
  useSubmitFetcher,
} from '@/components/ui'

export function UserFormDialog({ open, onClose, user, roleOptions, statusOptions }) {
  const editing = Boolean(user)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({ onSuccess: onClose })

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? `Edit ${user.name}` : 'New user'}
      description={
        editing
          ? 'Change their role, status or job details. Name and email are managed by the user.'
          : 'The user can sign in right away with this email and password.'
      }
    >
      <fetcher.Form method="post" className="flex flex-col gap-4">
        <input type="hidden" name="intent" value={editing ? 'update-user' : 'create-user'} />
        {editing ? <input type="hidden" name="userId" value={user.id} /> : null}
        <FormAlert>{formError}</FormAlert>
        {editing ? null : (
          <>
            <TextField
              label="Full name *"
              name="name"
              icon={UserRound}
              required
              error={fieldErrors.name}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Email *"
                name="email"
                type="email"
                icon={Mail}
                required
                autoComplete="off"
                error={fieldErrors.email}
              />
              <TextField
                label="Temporary password *"
                name="password"
                type="password"
                icon={LockKeyhole}
                required
                minLength={8}
                autoComplete="new-password"
                error={fieldErrors.password}
              />
            </div>
          </>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Role"
            name="role"
            options={roleOptions}
            defaultValue={user?.role ?? 'Team Member'}
            error={fieldErrors.role}
          />
          <SelectField
            label="Status"
            name="status"
            options={statusOptions}
            defaultValue={user?.status ?? 'active'}
            error={fieldErrors.status}
          />
          <TextField
            label="Job title"
            name="job_title"
            defaultValue={user?.jobTitle}
            error={fieldErrors.job_title}
          />
          <TextField
            label="Years of experience"
            name="years_of_experience"
            type="number"
            min={0}
            max={60}
            defaultValue={user?.yearsOfExperience ?? 0}
            error={fieldErrors.years_of_experience}
          />
        </div>
        <FormFooter
          pending={pending}
          submitLabel={editing ? 'Save changes' : 'Create user'}
          pendingLabel={editing ? 'Saving…' : 'Creating…'}
          onCancel={onClose}
        />
      </fetcher.Form>
    </Dialog>
  )
}
