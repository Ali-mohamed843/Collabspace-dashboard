import { cx } from '@/lib/classes'

export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div
      className={cx(
        'flex flex-col items-center justify-center gap-3 px-6 py-16 text-center',
        className,
      )}
    >
      {Icon ? (
        <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-500">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      ) : null}
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      {description ? <p className="max-w-sm text-sm text-gray-500">{description}</p> : null}
      {action}
    </div>
  )
}
