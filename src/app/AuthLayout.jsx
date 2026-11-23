import { Link, Outlet } from 'react-router'
import { ROUTES } from '@/app/routes'
import { Select } from '@/components/ui'

const LANGUAGES = [{ value: 'en', label: 'English' }]

export function AuthLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <header className="mx-auto flex h-16 w-full max-w-app items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.signIn} className="text-lg font-bold tracking-tight text-gray-900">
          Collabspace
        </Link>
        <Select
          label="Language. More languages are coming soon"
          options={LANGUAGES}
          value="en"
          disabled
        />
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
