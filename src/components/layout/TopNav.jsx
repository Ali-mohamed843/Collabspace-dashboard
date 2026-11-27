import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { GlobalSearch } from '@/components/layout/GlobalSearch'
import { MobileNav } from '@/components/layout/MobileNav'
import { NavTabs } from '@/components/layout/NavTabs'
import { NotificationsMenu } from '@/components/layout/NotificationsMenu'
import { UserMenu } from '@/components/layout/UserMenu'

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 bg-surface/95 shadow-card backdrop-blur">
      <div className="mx-auto flex min-h-20 w-full max-w-app items-center gap-x-3 px-4 sm:px-6 lg:px-8 xl:gap-x-6 xl:px-16">
        <MobileNav />
        <Link to={ROUTES.dashboard} className="text-xl font-semibold tracking-tight text-gray-900">
          Collabspace
        </Link>
        <div className="hidden xl:block">
          <NavTabs />
        </div>
        <div className="ml-auto flex h-20 items-center gap-2 sm:gap-3">
          <GlobalSearch />
          <NotificationsMenu />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
