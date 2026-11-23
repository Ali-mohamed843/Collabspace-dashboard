import { useRevalidator, useRouteError } from 'react-router'
import { CircleAlert } from 'lucide-react'
import { describeError } from '@/api/error-messages'
import { Button, EmptyState } from '@/components/ui'

export function PageError() {
  const error = useRouteError()
  const { revalidate, state } = useRevalidator()

  return (
    <div role="alert">
      <EmptyState
        icon={CircleAlert}
        title="This page couldn't load"
        description={describeError(error)}
        action={
          <Button onClick={revalidate} disabled={state === 'loading'}>
            {state === 'loading' ? 'Retrying…' : 'Try again'}
          </Button>
        }
      />
    </div>
  )
}
