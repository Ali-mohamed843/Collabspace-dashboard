import { PageHeader } from '@/components/ui'
import { ActiveProjectsCard } from '@/features/dashboard/components/ActiveProjectsCard'
import { AskAiCard } from '@/features/dashboard/components/AskAiCard'
import { MyTasksCard } from '@/features/dashboard/components/MyTasksCard'
import { ProjectOverviewCard } from '@/features/dashboard/components/ProjectOverviewCard'
import { RecentFilesCard } from '@/features/dashboard/components/RecentFilesCard'
import { StatsRow } from '@/features/dashboard/components/StatsRow'
import { TeamsCard } from '@/features/dashboard/components/TeamsCard'
import { UpcomingMeetingsCard } from '@/features/dashboard/components/UpcomingMeetingsCard'
import {
  getActiveProjects,
  getDefaultOverviewFilter,
  getMeetingRows,
  getMyOpenTasks,
  getOverviewFilterOptions,
  getOverviewSeries,
  getRecentFiles,
  getStatCards,
  getTeamProgress,
} from '@/features/dashboard/dashboard-selectors'

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Your team at a glance." />
      <div className="flex flex-col gap-4">
        <StatsRow stats={getStatCards()} />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <ProjectOverviewCard
            className="md:col-span-2"
            options={getOverviewFilterOptions()}
            defaultFilter={getDefaultOverviewFilter()}
            getSeries={getOverviewSeries}
          />
          <ActiveProjectsCard projects={getActiveProjects()} />
          <RecentFilesCard files={getRecentFiles()} />
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MyTasksCard tasks={getMyOpenTasks()} />
          <TeamsCard members={getTeamProgress()} />
          <UpcomingMeetingsCard meetings={getMeetingRows()} />
          <AskAiCard />
        </div>
      </div>
    </>
  )
}
