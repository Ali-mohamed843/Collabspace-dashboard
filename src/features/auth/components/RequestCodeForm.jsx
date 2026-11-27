import { Mail } from 'lucide-react'
import { Button, TextField } from '@/components/ui'
import { EMAIL_RULES } from '@/features/auth/auth-validation'
import { FormAlert } from '@/components/ui/FormAlert'
import { useAuthForm } from '@/features/auth/use-auth-form'

export function RequestCodeForm({ initialEmail, formError, serverErrors, pending, onSubmit }) {
  const { field, handleSubmit } = useAuthForm(EMAIL_RULES, {
    initialValues: { email: initialEmail ?? '' },
    serverErrors,
  })

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <FormAlert>{formError}</FormAlert>
      <TextField
        label="Email"
        icon={Mail}
        type="email"
        autoComplete="email"
        placeholder="Your email"
        {...field('email')}
      />
      <Button type="submit" className="w-full rounded-full" disabled={pending}>
        {pending ? 'Sending…' : 'Send code'}
      </Button>
    </form>
  )
}
