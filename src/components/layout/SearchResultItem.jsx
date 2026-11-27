import { ExternalLink } from 'lucide-react'
import { Avatar, Badge } from '@/components/ui'
import { SOFT_TONES, TEXT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'

export function SearchResultItem({ item, icon: Icon, tone, active, onHover, onChoose }) {
  return (
    <div
      id={item.id}
      role="option"
      aria-selected={active}
      tabIndex={-1}
      onMouseEnter={onHover}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onChoose}
      className={cx(
        'flex cursor-pointer items-start gap-3 rounded-control px-3 py-2.5 transition-colors',
        active ? 'bg-brand-50' : 'hover:bg-gray-50',
      )}
    >
      {item.person ? (
        <Avatar user={item.person} size="md" />
      ) : (
        <span
          className={cx(
            'grid size-10 shrink-0 place-items-center rounded-control',
            SOFT_TONES[tone],
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-semibold text-gray-900">{item.title}</span>
          {item.badge ? (
            <Badge tone={item.badge.tone} className="shrink-0">
              {item.badge.label}
            </Badge>
          ) : null}
        </span>
        {item.subtitle ? (
          <span className="mt-0.5 block truncate text-xs text-gray-600">{item.subtitle}</span>
        ) : null}
        {item.details.length > 0 ? (
          <span className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs text-gray-500">
            {item.details.map((detail, index) => (
              <span
                key={detail.text}
                className={cx(detail.tone ? cx('font-medium', TEXT_TONES[detail.tone]) : null)}
              >
                {index > 0 ? '• ' : null}
                {detail.text}
              </span>
            ))}
          </span>
        ) : null}
      </span>
      <ExternalLink className="mt-1 size-4 shrink-0 text-gray-300" aria-hidden="true" />
    </div>
  )
}
