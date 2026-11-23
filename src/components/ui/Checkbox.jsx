import { cx } from '@/lib/classes'

export function Checkbox({ label, className, ...inputProps }) {
  return (
    <label
      className={cx(
        'inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700',
        className,
      )}
    >
      <input
        type="checkbox"
        className="size-4 cursor-pointer rounded border-gray-300 accent-brand-500"
        {...inputProps}
      />
      {label}
    </label>
  )
}
