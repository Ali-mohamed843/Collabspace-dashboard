import { useState } from 'react'
import { Mail, UserRound } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Button, Checkbox, TextField } from '@/components/ui'
import { SIGN_UP_RULES } from '@/features/auth/auth-validation'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthFooterLink } from '@/features/auth/components/AuthFooterLink'
import { FormAlert } from '@/components/ui/FormAlert'
import { GoogleButton } from '@/features/auth/components/GoogleButton'
import { OrDivider } from '@/features/auth/components/OrDivider'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { useAuthForm } from '@/features/auth/use-auth-form'
import { useAuthSubmit } from '@/features/auth/use-auth-submit'

export function SignUpPage() {
  const [remember, setRemember] = useState(true)
  const { send, result, pending } = useAuthSubmit()
  const { field, handleSubmit } = useAuthForm(SIGN_UP_RULES, {
    serverErrors: result?.fieldErrors,
  })

  return (
    <AuthCard
      title="Sign Up"
      subtitle="Connect with every application."
      footer={
        <AuthFooterLink prompt="Already have an account?" to={ROUTES.signIn}>
          Sign In
        </AuthFooterLink>
      }
    >
      <GoogleButton label="Sign up with Google" remember={remember} />
      <OrDivider />
      <form
        noValidate
        onSubmit={handleSubmit((values) => send({ ...values, remember }))}
        className="flex flex-col gap-4"
      >
        <FormAlert>{result?.formError}</FormAlert>
        <TextField
          label="Full name"
          icon={UserRound}
          autoComplete="name"
          placeholder="Full name"
          {...field('fullName')}
        />
        <TextField
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Your email"
          {...field('email')}
        />
        <PasswordField autoComplete="new-password" {...field('password')} />
        <Checkbox
          name="remember"
          label="Remember me"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        <Button type="submit" className="w-full rounded-full" disabled={pending}>
          {pending ? 'Creating account…' : 'Sign up'}
        </Button>
      </form>
    </AuthCard>
  )
}
