import { useState } from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import { FolderSearch, Plus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, Card, EmptyState, PageHeader, Pagination } from '@/components/ui'
import { ProjectCardList } from '@/features/projects/components/ProjectCardList'
import { ProjectFilters } from '@/features/projects/components/ProjectFilters'
import { ProjectFormDialog } from '@/features/projects/components/ProjectFormDialog'
import { ProjectsTable } from '@/features/projects/components/ProjectsTable'
import {
  getProjectFilterOptions,
  getProjectFormOptions,
} from '@/features/projects/projects-selectors'

const CLOSED = { open: false, project: null }

export function ProjectsPage() {
  const { rows, pagination, filters, teams } = useLoaderData()
  const { canManage, isAdmin } = useCurrentUser()
  const [, setSearchParams] = useSearchParams()
  const [dialog, setDialog] = useState(CLOSED)

  const updateParam = (key, value) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        if (key !== 'page') next.delete('page')
        return next
      },
      { replace: key === 'search' },
    )

  return (
    <>
      <PageHeader
        title="All Projects"
        actions={
          canManage ? (
            <Button
              className="rounded-full px-5"
              onClick={() => setDialog({ open: true, project: null })}
            >
              Add Project
              <Plus className="size-4" aria-hidden="true" />
            </Button>
          ) : null
        }
      />
      <ProjectFilters
        filters={filters}
        options={getProjectFilterOptions()}
        onChange={updateParam}
      />
      {rows.length > 0 ? (
        <>
          <div className="md:hidden">
            <ProjectCardList
              rows={rows}
              canManage={canManage}
              canDelete={isAdmin}
              onEdit={(project) => setDialog({ open: true, project })}
            />
          </div>
          <div className="hidden md:block">
            <ProjectsTable
              rows={rows}
              canManage={canManage}
              canDelete={isAdmin}
              onEdit={(project) => setDialog({ open: true, project })}
            />
          </div>
        </>
      ) : (
        <Card>
          <EmptyState
            icon={FolderSearch}
            title="No projects found"
            description="Try a different search or clear the filters."
          />
        </Card>
      )}
      {pagination.lastPage > 1 ? (
        <Card padded={false} className="mt-2 overflow-hidden">
          <Pagination
            label="Project pages"
            page={pagination.page}
            lastPage={pagination.lastPage}
            total={pagination.total}
            onChange={(page) => updateParam('page', String(page))}
          />
        </Card>
      ) : null}
      {canManage ? (
        <ProjectFormDialog
          key={dialog.project?.id ?? 'new'}
          open={dialog.open}
          onClose={() => setDialog(CLOSED)}
          project={dialog.project}
          teams={teams}
          options={getProjectFormOptions()}
          action={ROUTES.projects}
        />
      ) : null}
    </>
  )
}
