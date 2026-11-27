import { useLoaderData } from 'react-router'
import { BarChart, LineChart } from '@/components/charts'
import { ChartCard } from '@/features/reports/components/ChartCard'
import { MemberProductivityCard } from '@/features/reports/components/MemberProductivityCard'
import { ProjectsHealthList } from '@/features/reports/components/ProjectsHealthList'
import { ProjectsProgressCard } from '@/features/reports/components/ProjectsProgressCard'
import { RateCard } from '@/features/reports/components/RateCard'
import { TeamPerformanceCard } from '@/features/reports/components/TeamPerformanceCard'

export function ReportsPage() {
  const report = useLoaderData()

  return (
    <>
      <h1 className="sr-only">Reports</h1>
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-3">
          {report.rates.map((card) => (
            <RateCard key={card.id} {...card} />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartCard title="Completed tasks" description="Tasks completed in each recent month">
            <BarChart
              items={report.completedBars}
              label="Completed tasks per month"
              valueLabel="Completed tasks"
            />
          </ChartCard>
          <ProjectsProgressCard options={report.projectOptions} />
          <ChartCard title="New tasks" description="Tasks created in each recent month">
            <LineChart
              labels={report.createdSeries.labels}
              values={report.createdSeries.values}
              area={false}
              label="Tasks created per month"
              valueLabel="New tasks"
            />
          </ChartCard>
          <ChartCard title="Tasks by status">
            <BarChart items={report.statusBars} label="Tasks by status" valueLabel="Tasks" />
          </ChartCard>
          <ChartCard title="Tasks by priority">
            <BarChart items={report.priorityBars} label="Tasks by priority" valueLabel="Tasks" />
          </ChartCard>
          <TeamPerformanceCard teams={report.teams} summary={report.teamSummary} />
        </div>
        {report.members.length > 0 ? <MemberProductivityCard members={report.members} /> : null}
        <ProjectsHealthList projects={report.projects} summary={report.healthSummary} />
      </div>
    </>
  )
}
