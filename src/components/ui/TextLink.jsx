import { Link } from 'react-router'

export function TextLink({ to, children }) {
  return (
    <Link to={to} className="text-xs font-medium text-brand-600 hover:text-brand-700">
      {children}
    </Link>
  )
}
