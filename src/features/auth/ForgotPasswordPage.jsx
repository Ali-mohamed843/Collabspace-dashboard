import { useNavigate } from 'react-router'
import { ROUTES } from '@/app/routes'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { AuthFooterLink } from '@/features/auth/components/AuthFooterLink'
import { NewPasswordForm } from '@/features/auth/components/NewPasswordForm'
import { RequestCodeForm } from '@/features/auth/components/RequestCodeForm'
import { VerifyCodeForm } from '@/features/auth/components/VerifyCodeForm'
import { useAuthSubmit } from '@/features/auth/use-auth-submit'

const subtitleFor = (step, email) => {
  if (step === 'code') return `Enter the code we sent to ${email}. It expires in 10 minutes.`
  if (step === 'password') return 'Choose a new password with at least 8 characters.'
  return "Enter your account email and we'll send you a reset code."
}

export function ForgotPasswordPage() {
  const navigate = useNavigate()
  const { send, result, pending } = useAuthSubmit()
  const step = result?.step ?? 'email'
  const { email, otp, codeSentAt } = result ?? {}
  const formProps = {
    pending,
    formError: result?.formError,
    serverErrors: result?.fieldErrors,
  }

  return (
    <AuthCard
      title="Reset password"
      subtitle={subtitleFor(step, email)}
      footer={
        <AuthFooterLink prompt="Remembered it?" to={ROUTES.signIn}>
          Sign In
        </AuthFooterLink>
      }
    >
      {step === 'email' ? (
        <RequestCodeForm
          {...formProps}
          initialEmail={email}
          onSubmit={(values) => send({ intent: 'request', email: values.email })}
        />
      ) : null}
      {step === 'code' ? (
        <VerifyCodeForm
          {...formProps}
          codeSentAt={codeSentAt}
          onSubmit={(values) => send({ intent: 'verify', email, otp: values.otp, codeSentAt })}
          onResend={() => send({ intent: 'request', email, codeSentAt })}
          onChangeEmail={() => navigate(ROUTES.forgotPassword, { replace: true })}
        />
      ) : null}
      {step === 'password' ? (
        <NewPasswordForm
          {...formProps}
          onSubmit={(values) => send({ intent: 'reset', email, otp, password: values.password })}
        />
      ) : null}
    </AuthCard>
  )
}
