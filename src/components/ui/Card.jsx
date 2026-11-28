import { cx } from '@/lib/classes'

export function Card({ as: Element = 'section', padded = true, className, children, ...props }) {
  return (
    <Element
      className={cx(
        'rounded-card border border-gray-100 bg-surface shadow-card',
        padded && 'p-5',
        className,
      )}
      {...props}
    >
      {children}
    </Element>
  )
}

export function CardHeader({ title, action, className }) {
  return (
    <header className={cx('mb-4 flex flex-wrap items-center justify-between gap-3', className)}>
      <h2 className="text-base font-semibold text-gray-900">{title}</h2>
      {action}
    </header>
  )
}
