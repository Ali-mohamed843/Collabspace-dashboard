import { useNavigate } from 'react-router'
import { Mail } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Button, Checkbox, TextField } from '@/components/ui'
import { SIGN_IN_RULES } from '@/features/auth/auth-validation'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthFooterLink } from '@/features/auth/components/AuthFooterLink'
import { GoogleButton } from '@/features/auth/components/GoogleButton'
import { OrDivider } from '@/features/auth/components/OrDivider'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { useAuthForm } from '@/features/auth/use-auth-form'

export function SignInPage() {
  const navigate = useNavigate()
  const { field, handleSubmit } = useAuthForm(SIGN_IN_RULES)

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
      <GoogleButton label="Sign in with Google" />
      <OrDivider />
      <form
        noValidate
        onSubmit={handleSubmit(() => navigate(ROUTES.dashboard, { replace: true }))}
        className="flex flex-col gap-4"
      >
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
          <Checkbox name="remember" label="Remember me" defaultChecked />
          <button
            type="button"
            disabled
            title="Password reset is coming soon"
            className="text-sm font-medium text-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Forgot password?
          </button>
        </div>
        <Button type="submit" className="w-full">
          Log in
        </Button>
      </form>
    </AuthCard>
  )
}
