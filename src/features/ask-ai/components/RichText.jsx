import { cx } from '@/lib/classes'

export function RichText({ blocks, className }) {
  return (
    <div className={cx('flex flex-col gap-1.5 text-sm leading-6', className)}>
      {blocks.map((block, blockIndex) => (
        <p key={blockIndex} className={cx(block.bullet && 'flex gap-2')}>
          {block.bullet ? <span aria-hidden="true">•</span> : null}
          <span>
            {block.segments.map((segment, segmentIndex) =>
              segment.bold ? (
                <strong key={segmentIndex} className="font-semibold">
                  {segment.text}
                </strong>
              ) : (
                <span key={segmentIndex}>{segment.text}</span>
              ),
            )}
          </span>
        </p>
      ))}
    </div>
  )
}
