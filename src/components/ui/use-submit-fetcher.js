import { useEffect, useEffectEvent } from 'react'
import { useFetcher } from 'react-router'

export function useSubmitFetcher({ onSuccess } = {}) {
  const fetcher = useFetcher()
  const result = fetcher.state === 'idle' ? fetcher.data : undefined
  const notifySuccess = useEffectEvent((data) => onSuccess?.(data))

  useEffect(() => {
    if (result?.ok) notifySuccess(result)
  }, [result])

  return {
    fetcher,
    pending: fetcher.state !== 'idle',
    formError: result?.ok === false ? result.formError : null,
    fieldErrors: result?.ok === false ? result.fieldErrors : {},
  }
}
