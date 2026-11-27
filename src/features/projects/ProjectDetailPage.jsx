import { useState } from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Tabs } from '@/components/ui'
import { ProjectFilesTab } from '@/features/projects/components/ProjectFilesTab'
import { ProjectFormDialog } from '@/features/projects/components/ProjectFormDialog'
import { ProjectHeader } from '@/features/projects/components/ProjectHeader'
import { ProjectOverviewTab } from '@/features/projects/components/ProjectOverviewTab'
import { ProjectTasksTab } from '@/features/projects/components/ProjectTasksTab'
import { ProjectTeamTab } from '@/features/projects/components/ProjectTeamTab'
import {
  getProjectDetailTabs,
  getProjectFormOptions,
  resolveProjectDetailTab,
} from '@/features/projects/projects-selectors'

export function ProjectDetailPage() {
  const { project, allTeams } = useLoaderData()
  const { canManage, isAdmin } = useCurrentUser()
  const [searchParams, setSearchParams] = useSearchParams()
  const [editing, setEditing] = useState(false)
  const tab = resolveProjectDetailTab(searchParams.get('tab'))

  const panels = {
    overview: () => <ProjectOverviewTab project={project} />,
    tasks: () => (
      <ProjectTasksTab projectId={project.id} columns={project.taskColumns} canManage={canManage} />
    ),
    team: () => <ProjectTeamTab project={project} allTeams={allTeams} canManage={canManage} />,
    files: () => <ProjectFilesTab projectId={project.id} files={project.files} />,
  }

  return (
    <>
      <ProjectHeader
        project={project}
        canManage={canManage}
        canDelete={isAdmin}
        onEdit={() => setEditing(true)}
      />
      <div className="mb-5">
        <Tabs
          label="Project sections"
          items={getProjectDetailTabs()}
          value={tab}
          onChange={(value) => setSearchParams({ tab: value }, { replace: true })}
        />
      </div>
      <div role="tabpanel">{panels[tab]()}</div>
      {canManage ? (
        <ProjectFormDialog
          open={editing}
          onClose={() => setEditing(false)}
          project={{ ...project, teams: project.teamIds.map((id) => ({ id })) }}
          teams={allTeams}
          options={getProjectFormOptions()}
          action={ROUTES.project(project.id)}
        />
      ) : null}
    </>
  )
}
