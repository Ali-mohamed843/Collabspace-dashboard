import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { IconButton } from '@/components/ui'

export function AiMessageActions({ text }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <IconButton
      label={copied ? 'Copied' : 'Copy answer'}
      icon={copied ? Check : Copy}
      onClick={copy}
    />
  )
}
