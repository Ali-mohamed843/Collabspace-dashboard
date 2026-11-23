import { useLoaderData } from 'react-router'
import { PageHeader } from '@/components/ui'
import { ActiveProjectsCard } from '@/features/dashboard/components/ActiveProjectsCard'
import { AskAiCard } from '@/features/dashboard/components/AskAiCard'
import { MyTasksCard } from '@/features/dashboard/components/MyTasksCard'
import { ProjectOverviewCard } from '@/features/dashboard/components/ProjectOverviewCard'
import { RecentFilesCard } from '@/features/dashboard/components/RecentFilesCard'
import { StatsRow } from '@/features/dashboard/components/StatsRow'
import { TeamsCard } from '@/features/dashboard/components/TeamsCard'
import { UpcomingMeetingsCard } from '@/features/dashboard/components/UpcomingMeetingsCard'

export function DashboardPage() {
  const dashboard = useLoaderData()

  return (
    <>
      <PageHeader title="Dashboard" description="Your team at a glance." />
      <div className="flex flex-col gap-4">
        <StatsRow stats={dashboard.stats} />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <ProjectOverviewCard className="md:col-span-2" {...dashboard.overview} />
          <ActiveProjectsCard projects={dashboard.activeProjects} />
          <RecentFilesCard files={dashboard.recentFiles} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MyTasksCard tasks={dashboard.myTasks} />
          <TeamsCard teams={dashboard.teams} />
          <UpcomingMeetingsCard meetings={dashboard.meetings} />
          <AskAiCard />
        </div>
      </div>
    </>
  )
}
