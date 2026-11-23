import { BarChart, Gauge } from '@/components/charts'
import { Card, CardHeader, FileList, MemberList } from '@/components/ui'
import { formatPercent } from '@/lib/format'

const PREVIEW_FILES = 3

export function ProjectOverviewTab({ project }) {
  const { progress } = project

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader title="Description" />
        <p className="text-sm leading-6 text-gray-600">{project.description}</p>
      </Card>
      <Card className="flex flex-col items-center text-center lg:row-span-2">
        <CardHeader title="Project progress" className="self-stretch" />
        <Gauge
          value={progress.ratio}
          radius={72}
          strokeWidth={14}
          label={`${project.name} progress ${formatPercent(progress.ratio)}`}
          className="w-48"
        />
        <p className="-mt-8 text-3xl font-semibold text-gray-900">
          {formatPercent(progress.ratio)}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          {progress.completed} of {progress.total} tasks completed
        </p>
        <div className="mt-6 w-full border-t border-gray-100 pt-4 text-left">
          <h3 className="mb-3 text-sm font-semibold text-gray-900">Team members</h3>
          <MemberList members={project.members} />
        </div>
      </Card>
      <Card>
        <CardHeader title="Tasks by status" />
        <BarChart items={project.statusBreakdown} label={`${project.name} tasks by status`} />
      </Card>
      <Card>
        <CardHeader title="Project files" />
        <FileList files={project.files.slice(0, PREVIEW_FILES)} />
      </Card>
    </div>
  )
}
