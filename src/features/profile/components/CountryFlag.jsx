import { useId } from 'react'

const STRIPES = {
  EG: { direction: 'row', colors: ['#ce1126', '#ffffff', '#000000'], mark: '#c09300' },
  KW: { direction: 'row', colors: ['#007a3d', '#ffffff', '#ce1126'], hoist: '#000000' },
  AE: { direction: 'row', colors: ['#00732f', '#ffffff', '#000000'], hoist: '#ff0000' },
  DE: { direction: 'row', colors: ['#000000', '#dd0000', '#ffce00'] },
  FR: { direction: 'column', colors: ['#002395', '#ffffff', '#ed2939'] },
}

function StripedFlag({ direction, colors, mark, hoist }) {
  const size = 24 / colors.length
  return (
    <>
      {colors.map((color, index) =>
        direction === 'row' ? (
          <rect key={color} x="0" y={index * size} width="24" height={size} fill={color} />
        ) : (
          <rect key={color} x={index * size} y="0" width={size} height="24" fill={color} />
        ),
      )}
      {hoist ? <rect x="0" y="0" width="7" height="24" fill={hoist} /> : null}
      {mark ? <circle cx="12" cy="12" r="2.4" fill={mark} /> : null}
    </>
  )
}

const DRAWINGS = {
  SA: (
    <>
      <rect width="24" height="24" fill="#006c35" />
      <rect x="6" y="15" width="12" height="1.2" rx="0.6" fill="#ffffff" />
      <rect x="6" y="9" width="12" height="2" rx="1" fill="#ffffff" />
    </>
  ),
  QA: (
    <>
      <rect width="24" height="24" fill="#8a1538" />
      <path d="M0 0h8l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2H0z" fill="#ffffff" />
    </>
  ),
  GB: (
    <>
      <rect width="24" height="24" fill="#012169" />
      <path d="M0 0l24 24M24 0L0 24" stroke="#ffffff" strokeWidth="4" />
      <path d="M0 0l24 24M24 0L0 24" stroke="#c8102e" strokeWidth="1.6" />
      <path d="M12 0v24M0 12h24" stroke="#ffffff" strokeWidth="6" />
      <path d="M12 0v24M0 12h24" stroke="#c8102e" strokeWidth="3.4" />
    </>
  ),
  US: (
    <>
      {Array.from({ length: 7 }, (_, index) => (
        <rect
          key={index}
          y={index * (24 / 7)}
          width="24"
          height={24 / 7}
          fill={index % 2 === 0 ? '#b22234' : '#ffffff'}
        />
      ))}
      <rect width="11" height="13" fill="#3c3b6e" />
    </>
  ),
}

export function CountryFlag({ code }) {
  const clipId = `flag-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const stripes = STRIPES[code]
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 shrink-0 rounded-full ring-1 ring-gray-200"
      aria-hidden="true"
    >
      <clipPath id={clipId}>
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        {stripes ? (
          <StripedFlag {...stripes} />
        ) : (
          (DRAWINGS[code] ?? <rect width="24" height="24" fill="#e4e7ec" />)
        )}
      </g>
    </svg>
  )
}
