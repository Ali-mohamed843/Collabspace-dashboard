import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Mail } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Button, Checkbox, TextField } from '@/components/ui'
import { SIGN_IN_RULES } from '@/features/auth/auth-validation'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthFooterLink } from '@/features/auth/components/AuthFooterLink'
import { FormAlert } from '@/components/ui/FormAlert'
import { GoogleButton } from '@/features/auth/components/GoogleButton'
import { OrDivider } from '@/features/auth/components/OrDivider'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { useAuthForm } from '@/features/auth/use-auth-form'
import { useAuthSubmit } from '@/features/auth/use-auth-submit'

export function SignInPage() {
  const [searchParams] = useSearchParams()
  const [remember, setRemember] = useState(true)
  const { send, result, pending } = useAuthSubmit()
  const { field, handleSubmit } = useAuthForm(SIGN_IN_RULES, {
    serverErrors: result?.fieldErrors,
  })
  const passwordWasReset = searchParams.get('reset') === '1'

  return (
    <AuthCard
      title="Sign In"
      subtitle="Welcome back, you've been missed!"
      footer={
        <AuthFooterLink prompt="Don't have an account yet?" to={ROUTES.signUp}>
          Sign Up
        </AuthFooterLink>
      }
    >
      <GoogleButton
        label="Sign in with Google"
        remember={remember}
        next={searchParams.get('next')}
      />
      <OrDivider />
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          send({ ...values, remember, next: searchParams.get('next') }),
        )}
        className="flex flex-col gap-4"
      >
        {passwordWasReset && !result ? (
          <FormAlert tone="success">Your password was changed. Sign in with the new one.</FormAlert>
        ) : null}
        <FormAlert>{result?.formError}</FormAlert>
        <TextField
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="Your email"
          {...field('email')}
        />
        <PasswordField autoComplete="current-password" {...field('password')} />
        <div className="flex items-center justify-between gap-3">
          <Checkbox
            name="remember"
            label="Remember me"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <Link
            to={ROUTES.forgotPassword}
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full rounded-full" disabled={pending}>
          {pending ? 'Signing in…' : 'Log in'}
        </Button>
      </form>
    </AuthCard>
  )
}
