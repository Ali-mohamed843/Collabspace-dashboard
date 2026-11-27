import { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { cx } from '@/lib/classes'

export function Drawer({ open, title, description, onClose, footer, side = 'right', children }) {
  const ref = useRef(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const drawer = ref.current
    if (!drawer) return
    if (open && !drawer.open) drawer.showModal()
    if (!open && drawer.open) drawer.close()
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
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className={cx(
        'm-0 h-dvh max-h-none w-full max-w-md bg-surface p-0 text-gray-900 shadow-popover backdrop:bg-gray-900/20 backdrop:backdrop-blur-sm',
        side === 'left' ? 'mr-auto animate-drawer-in-left' : 'ml-auto animate-drawer-in',
      )}
    >
      {open ? (
        <div className="flex h-full flex-col">
          <header className="flex shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-6 py-5">
            <div>
              <h2 id={titleId} className="text-xl font-semibold text-gray-900">
                {title}
              </h2>
              {description ? (
                <p id={descriptionId} className="mt-1 text-sm text-gray-500">
                  {description}
                </p>
              ) : null}
            </div>
            <IconButton label="Close" icon={X} onClick={onClose} />
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>
          {footer ? (
            <footer className="shrink-0 border-t border-gray-100 px-6 py-4">{footer}</footer>
          ) : null}
        </div>
      ) : null}
    </dialog>
  )
}
