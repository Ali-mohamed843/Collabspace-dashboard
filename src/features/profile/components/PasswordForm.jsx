import { useRef } from 'react'
import { LockKeyhole } from 'lucide-react'
import { Button, FormAlert, TextField, useSubmitFetcher } from '@/components/ui'
import { SettingsSection } from '@/features/profile/components/SettingsSection'

export function PasswordForm() {
  const formRef = useRef(null)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({
    onSuccess: () => formRef.current?.reset(),
  })
  const saved = fetcher.state === 'idle' && fetcher.data?.ok

  return (
    <fetcher.Form ref={formRef} method="post" className="pt-6">
      <input type="hidden" name="intent" value="password" />
      <SettingsSection title="Password" description="At least 8 characters.">
        <TextField
          label="Current password"
          name="current_password"
          type="password"
          icon={LockKeyhole}
          autoComplete="current-password"
          required
          error={fieldErrors.current_password}
          className="sm:col-span-2"
        />
        <TextField
          label="New password"
          name="password"
          type="password"
          icon={LockKeyhole}
          autoComplete="new-password"
          minLength={8}
          required
          error={fieldErrors.password}
        />
        <TextField
          label="Confirm new password"
          name="password_confirmation"
          type="password"
          icon={LockKeyhole}
          autoComplete="new-password"
          required
          error={fieldErrors.password_confirmation}
        />
      </SettingsSection>
      <div className="flex flex-col items-end gap-3 pt-6">
        <FormAlert>{formError}</FormAlert>
        {saved ? <FormAlert tone="success">Password changed.</FormAlert> : null}
        <Button type="submit" disabled={pending}>
          {pending ? 'Changing…' : 'Change password'}
        </Button>
      </div>
    </fetcher.Form>
  )
}
