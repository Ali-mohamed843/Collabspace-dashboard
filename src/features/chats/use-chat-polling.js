import { useEffect } from 'react'
import { useRevalidator } from 'react-router'

const POLL_MS = 15000

export function useChatPolling(active) {
  const { revalidate, state } = useRevalidator()

  useEffect(() => {
    if (!active) return undefined
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible' && state === 'idle') revalidate()
    }, POLL_MS)
    return () => clearInterval(timer)
  }, [active, revalidate, state])
}
