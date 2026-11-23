import { CircleAlert, CircleCheck } from 'lucide-react'
import { cx } from '@/lib/classes'

const TONES = {
  danger: { icon: CircleAlert, className: 'bg-danger-50 text-danger-700', role: 'alert' },
  success: { icon: CircleCheck, className: 'bg-success-50 text-success-700', role: 'status' },
}

export function FormAlert({ tone = 'danger', children }) {
  if (!children) return null
  const { icon: Icon, className, role } = TONES[tone]

  return (
    <p role={role} className={cx('flex items-start gap-2 rounded-control p-3 text-sm', className)}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
