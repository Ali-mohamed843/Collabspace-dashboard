import { useState } from 'react'
import { SOLID_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { getInitials } from '@/lib/format'

const SIZES = {
  xs: { className: 'size-6 text-2xs', letters: 1 },
  sm: { className: 'size-8 text-xs', letters: 2 },
  md: { className: 'size-10 text-sm', letters: 2 },
  lg: { className: 'size-16 text-xl', letters: 2 },
  xl: { className: 'size-24 text-2xl', letters: 2 },
}

export function Avatar({ user, size = 'sm', className }) {
  const { className: sizeClassName, letters } = SIZES[size]
  const [failedUrl, setFailedUrl] = useState(null)
  const showPhoto = Boolean(user.avatarUrl) && failedUrl !== user.avatarUrl

  return (
    <span
      role="img"
      aria-label={user.name}
      title={user.name}
      className={cx(
        'inline-grid shrink-0 place-items-center overflow-hidden rounded-full font-semibold text-white select-none',
        SOLID_TONES[user.tone] ?? SOLID_TONES.neutral,
        sizeClassName,
        className,
      )}
    >
      {showPhoto ? (
        <img
          src={user.avatarUrl}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(user.avatarUrl)}
          className="size-full object-cover"
        />
      ) : (
        getInitials(user.name).slice(0, letters)
      )}
    </span>
  )
}
