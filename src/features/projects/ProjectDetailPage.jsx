import { Link, useParams, useSearchParams } from 'react-router'
import { FolderX } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { EmptyState, Tabs, buttonStyles } from '@/components/ui'
import { ProjectFilesTab } from '@/features/projects/components/ProjectFilesTab'
import { ProjectHeader } from '@/features/projects/components/ProjectHeader'
import { ProjectOverviewTab } from '@/features/projects/components/ProjectOverviewTab'
import { ProjectTasksTab } from '@/features/projects/components/ProjectTasksTab'
import { ProjectTeamTab } from '@/features/projects/components/ProjectTeamTab'
import {
  getProjectDetail,
  getProjectDetailTabs,
  resolveProjectDetailTab,
} from '@/features/projects/projects-selectors'

const TAB_PANELS = {
  overview: (project) => <ProjectOverviewTab project={project} />,
  tasks: (project) => <ProjectTasksTab tasks={project.tasks} />,
  team: (project) => <ProjectTeamTab members={project.members} />,
  files: (project) => <ProjectFilesTab files={project.files} />,
}

export function ProjectDetailPage() {
  const { projectId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const project = getProjectDetail(projectId)
  const tab = resolveProjectDetailTab(searchParams.get('tab'))

  if (!project) {
    return (
      <EmptyState
        icon={FolderX}
        title="Project not found"
        description="This project does not exist or was removed."
        action={
          <Link to={ROUTES.projects} className={buttonStyles()}>
            Back to projects
          </Link>
        }
      />
    )
  }

  return (
    <>
      <ProjectHeader project={project} />
      <div className="mb-5">
        <Tabs
          label="Project sections"
          items={getProjectDetailTabs()}
          value={tab}
          onChange={(value) => setSearchParams({ tab: value }, { replace: true })}
        />
      </div>
      <div role="tabpanel">{TAB_PANELS[tab](project)}</div>
    </>
  )
}
