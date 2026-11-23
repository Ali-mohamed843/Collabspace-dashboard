import { useRouteError, useRevalidator } from 'react-router'
import { WifiOff } from 'lucide-react'
import { describeError } from '@/api/error-messages'
import { Button } from '@/components/ui'

export function RouteError() {
  const error = useRouteError()
  const { revalidate, state } = useRevalidator()

  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas px-4">
      <div role="alert" className="flex max-w-sm flex-col items-center gap-3 text-center">
        <WifiOff className="size-8 text-gray-400" aria-hidden="true" />
        <h1 className="text-lg font-semibold text-gray-900">Something went wrong</h1>
        <p className="text-sm text-gray-600">{describeError(error)}</p>
        <Button onClick={revalidate} disabled={state === 'loading'}>
          {state === 'loading' ? 'Retrying…' : 'Try again'}
        </Button>
      </div>
    </div>
  )
}
