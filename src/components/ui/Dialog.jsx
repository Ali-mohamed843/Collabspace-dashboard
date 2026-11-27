import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { cx } from '@/lib/classes'

const SIZES = {
  md: 'max-w-lg',
  lg: 'max-w-2xl',
}

export function Dialog({ open, title, description, onClose, children, size = 'md', className }) {
  const ref = useRef(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className={cx(
        'm-auto max-h-dialog w-dialog overflow-hidden rounded-card bg-surface p-0 text-gray-900 shadow-popover backdrop:bg-gray-900/40',
        SIZES[size],
        className,
      )}
    >
      {open ? (
        <div className="flex max-h-dialog flex-col">
          <header className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-5 py-4">
            <div>
              <h2 id={titleId} className="text-base font-semibold text-gray-900">
                {title}
              </h2>
              {description ? (
                <p id={descriptionId} className="mt-0.5 text-sm text-gray-500">
                  {description}
                </p>
              ) : null}
            </div>
            <IconButton label="Close" icon={X} onClick={onClose} />
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-6">{children}</div>
        </div>
      ) : null}
    </dialog>
  )
}
