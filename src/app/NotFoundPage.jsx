import { Link } from 'react-router'
import { EmptyState, buttonStyles } from '@/components/ui'
import { ROUTES } from '@/app/routes'

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you are looking for does not exist or was moved."
      action={
        <Link to={ROUTES.dashboard} className={buttonStyles()}>
          Back to dashboard
        </Link>
      }
    />
  )
}
