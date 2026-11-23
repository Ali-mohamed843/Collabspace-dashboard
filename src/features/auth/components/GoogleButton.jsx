import { Button } from '@/components/ui'

export function GoogleButton({ label }) {
  return (
    <Button variant="secondary" className="w-full" disabled title="Google sign-in is coming soon">
      <img src="/icons/google.svg" alt="" width="16" height="16" />
      {label}
    </Button>
  )
}
