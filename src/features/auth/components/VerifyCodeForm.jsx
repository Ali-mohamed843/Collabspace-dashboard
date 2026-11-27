import { KeyRound } from 'lucide-react'
import { Button, TextField } from '@/components/ui'
import { OTP_RULES } from '@/features/auth/auth-validation'
import { FormAlert } from '@/components/ui/FormAlert'
import { ResendCodeButton } from '@/features/auth/components/ResendCodeButton'
import { useAuthForm } from '@/features/auth/use-auth-form'

export function VerifyCodeForm({
  codeSentAt,
  formError,
  serverErrors,
  pending,
  onSubmit,
  onResend,
  onChangeEmail,
}) {
  const { field, handleSubmit } = useAuthForm(OTP_RULES, { serverErrors })

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <FormAlert>{formError}</FormAlert>
      <TextField
        label="Code"
        icon={KeyRound}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="6-digit code"
        {...field('otp')}
      />
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onChangeEmail}
          className="text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          Use another email
        </button>
        <ResendCodeButton codeSentAt={codeSentAt} onResend={onResend} disabled={pending} />
      </div>
      <Button type="submit" className="w-full rounded-full" disabled={pending}>
        {pending ? 'Checking…' : 'Continue'}
      </Button>
    </form>
  )
}
