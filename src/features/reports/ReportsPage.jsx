import { PageHeader } from '@/components/ui'
import { OnTimeCard } from '@/features/reports/components/OnTimeCard'
import { ProjectsProgressCard } from '@/features/reports/components/ProjectsProgressCard'
import { RateCard } from '@/features/reports/components/RateCard'
import { ReportRequestForm } from '@/features/reports/components/ReportRequestForm'
import { WorkerActivityCard } from '@/features/reports/components/WorkerActivityCard'
import {
  getDefaultProgressFilter,
  getOnTimeBars,
  getProgressFilterOptions,
  getProgressSeries,
  getRateCards,
  getReportFormOptions,
  getWorkerActivitySeries,
} from '@/features/reports/reports-selectors'

export function ReportsPage() {
  const formOptions = getReportFormOptions()

  return (
    <>
      <PageHeader title="Reports" description="How your team and projects are performing." />
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-3">
          {getRateCards().map((card) => (
            <RateCard key={card.id} {...card} />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <OnTimeCard bars={getOnTimeBars()} />
          <ProjectsProgressCard
            options={getProgressFilterOptions()}
            defaultFilter={getDefaultProgressFilter()}
            getSeries={getProgressSeries}
          />
          <WorkerActivityCard series={getWorkerActivitySeries()} periods={formOptions.periods} />
          <ReportRequestForm types={formOptions.types} />
        </div>
      </div>
    </>
  )
}
