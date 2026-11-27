import { ChevronDown } from 'lucide-react'
import { FLOATING_CONTROL } from '@/components/ui/FloatingField'
import { cx } from '@/lib/classes'

export function FloatingSelect({ options, className, ...props }) {
  return (
    <>
      <select className={cx(FLOATING_CONTROL, 'h-12 appearance-none pr-6', className)} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 size-4 text-gray-500"
        aria-hidden="true"
      />
    </>
  )
}
