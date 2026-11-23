import { buttonStyles } from '@/components/ui/button-styles'

export function IconButton({ label, icon: Icon, variant = 'ghost', className, badge, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={buttonStyles({ variant, size: 'icon', className: ['relative', className] })}
      {...props}
    >
      <Icon className="size-5" aria-hidden="true" />
      {badge ? (
        <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-danger-500 ring-2 ring-surface" />
      ) : null}
    </button>
  )
}
