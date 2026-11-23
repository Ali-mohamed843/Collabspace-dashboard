import { useEffect, useState } from 'react'

const RESEND_DELAY_MS = 60000
const TICK_MS = 1000

export function ResendCodeButton({ codeSentAt, onResend, disabled }) {
  const [now, setNow] = useState(() => Date.now())
  const secondsLeft = Math.max(0, Math.ceil((codeSentAt + RESEND_DELAY_MS - now) / TICK_MS))
  const waiting = secondsLeft > 0

  useEffect(() => {
    if (!waiting) return undefined
    const timer = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(timer)
  }, [waiting])

  return (
    <button
      type="button"
      onClick={onResend}
      disabled={disabled || waiting}
      className="text-sm font-medium text-brand-600 hover:text-brand-700 disabled:cursor-not-allowed disabled:text-gray-500"
    >
      {waiting ? `Resend code in ${secondsLeft}s` : 'Resend code'}
    </button>
  )
}
