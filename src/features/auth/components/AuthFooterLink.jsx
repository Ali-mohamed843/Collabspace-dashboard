import { Link } from 'react-router'

export function AuthFooterLink({ prompt, to, children }) {
  return (
    <>
      {prompt}{' '}
      <Link to={to} className="font-semibold text-brand-600 hover:text-brand-700">
        {children}
      </Link>
    </>
  )
}
