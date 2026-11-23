import { useEffect } from 'react'
import { useRevalidator } from 'react-router'

const POLL_MS = 15000

export function useChatPolling(active) {
  const { revalidate, state } = useRevalidator()

  useEffect(() => {
    if (!active) return undefined
    const refresh = () => {
      if (document.visibilityState === 'visible' && state === 'idle') revalidate()
    }
    const timer = setInterval(refresh, POLL_MS)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [active, revalidate, state])
}
