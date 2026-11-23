import { SOFT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'

export function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        SOFT_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
