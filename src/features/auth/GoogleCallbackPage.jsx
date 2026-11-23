import { Link, useLoaderData } from 'react-router'
import { ROUTES } from '@/app/routes'
import { FormAlert, buttonStyles } from '@/components/ui'
import { AuthCard } from '@/features/auth/components/AuthCard'

export function GoogleCallbackPage() {
  const result = useLoaderData()

  return (
    <AuthCard
      title="Google sign-in"
      subtitle="We couldn't finish signing you in."
      footer={
        <Link to={ROUTES.signIn} className="font-semibold text-brand-600 hover:text-brand-700">
          Back to Sign In
        </Link>
      }
    >
      <div className="flex flex-col gap-4">
        <FormAlert>{result?.formError ?? 'Something went wrong. Please try again.'}</FormAlert>
        <Link to={ROUTES.signIn} className={buttonStyles({ className: 'w-full' })}>
          Try again
        </Link>
      </div>
    </AuthCard>
  )
}
