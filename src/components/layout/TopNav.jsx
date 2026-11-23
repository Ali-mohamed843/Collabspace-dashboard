import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { GlobalSearch } from '@/components/layout/GlobalSearch'
import { NavTabs } from '@/components/layout/NavTabs'
import { NotificationsMenu } from '@/components/layout/NotificationsMenu'
import { UserMenu } from '@/components/layout/UserMenu'

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-gray-100 bg-surface/90 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-app flex-wrap items-center gap-x-4 px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.dashboard} className="text-lg font-bold tracking-tight text-gray-900">
          Collabspace
        </Link>
        <div className="order-last w-full pb-3 md:order-none md:w-auto md:pb-0">
          <NavTabs />
        </div>
        <div className="ml-auto flex h-16 items-center gap-2">
          <GlobalSearch />
          <NotificationsMenu />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
