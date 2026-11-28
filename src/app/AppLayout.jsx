import { Outlet, useNavigation } from 'react-router'
import { TopNav } from '@/components/layout/TopNav'
import { NavigationProgress } from '@/components/layout/NavigationProgress'
import { PageScroll } from '@/components/layout/PageScroll'

export function AppLayout() {
  const { state } = useNavigation()

  return (
    <div className="min-h-dvh bg-canvas">
      <NavigationProgress active={state === 'loading'} />
      <PageScroll />
      <TopNav />
      <main className="mx-auto w-full max-w-app px-4 py-6 sm:px-6 lg:px-8 xl:px-16">
        <Outlet />
      </main>
    </div>
  )
}
