import { useNavigate } from 'react-router'
import { Mail, UserRound } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Button, Checkbox, TextField } from '@/components/ui'
import { SIGN_UP_RULES } from '@/features/auth/auth-validation'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthFooterLink } from '@/features/auth/components/AuthFooterLink'
import { GoogleButton } from '@/features/auth/components/GoogleButton'
import { OrDivider } from '@/features/auth/components/OrDivider'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { useAuthForm } from '@/features/auth/use-auth-form'

export function SignUpPage() {
  const navigate = useNavigate()
  const { field, handleSubmit } = useAuthForm(SIGN_UP_RULES)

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
      <GoogleButton label="Sign up with Google" />
      <OrDivider />
      <form
        noValidate
        onSubmit={handleSubmit(() => navigate(ROUTES.dashboard, { replace: true }))}
        className="flex flex-col gap-4"
      >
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
        <Checkbox name="remember" label="Remember me" defaultChecked />
        <Button type="submit" className="w-full">
          Sign up
        </Button>
      </form>
    </AuthCard>
  )
}
