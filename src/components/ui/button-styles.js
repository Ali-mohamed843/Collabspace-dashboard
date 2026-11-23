import { cx } from '@/lib/classes'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors disabled:pointer-events-none disabled:opacity-50'

const VARIANTS = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  secondary: 'border border-gray-200 bg-surface text-gray-700 hover:bg-gray-50',
  ghost: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
  danger: 'bg-danger-500 text-white hover:bg-danger-700',
}

const SIZES = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  icon: 'size-9',
}

export const buttonStyles = ({ variant = 'primary', size = 'md', className } = {}) =>
  cx(BASE, VARIANTS[variant], SIZES[size], className)
