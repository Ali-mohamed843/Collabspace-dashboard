import { Button } from '@/components/ui'
import { NEW_PASSWORD_RULES } from '@/features/auth/auth-validation'
import { FormAlert } from '@/components/ui/FormAlert'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { useAuthForm } from '@/features/auth/use-auth-form'

export function NewPasswordForm({ formError, serverErrors, pending, onSubmit }) {
  const { field, handleSubmit } = useAuthForm(NEW_PASSWORD_RULES, { serverErrors })

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <FormAlert>{formError}</FormAlert>
      <PasswordField label="New password" autoComplete="new-password" {...field('password')} />
      <Button type="submit" className="w-full rounded-full" disabled={pending}>
        {pending ? 'Saving…' : 'Change password'}
      </Button>
    </form>
  )
}
