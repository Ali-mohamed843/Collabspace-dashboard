import { cx } from '@/lib/classes'

export function NavigationProgress({ active }) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-brand-500 transition-transform duration-500',
        active ? 'scale-x-75' : 'scale-x-0',
      )}
    />
  )
}
