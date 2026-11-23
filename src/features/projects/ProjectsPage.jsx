import { useDeferredValue, useState } from 'react'
import { FolderSearch, Plus } from 'lucide-react'
import { Button, Card, EmptyState, PageHeader } from '@/components/ui'
import { ProjectFilters } from '@/features/projects/components/ProjectFilters'
import { ProjectsTable } from '@/features/projects/components/ProjectsTable'
import {
  getDefaultProjectFilters,
  getProjectFilterOptions,
  getProjectRows,
} from '@/features/projects/projects-selectors'
import { pluralize } from '@/lib/format'

export function ProjectsPage() {
  const [filters, setFilters] = useState(getDefaultProjectFilters)
  const query = useDeferredValue(filters.query)
  const rows = getProjectRows({ ...filters, query })

  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }))

  return (
    <>
      <PageHeader
        title="All Projects"
        description={pluralize(rows.length, 'project')}
        actions={
          <Button disabled title="Coming soon">
            <Plus className="size-4" aria-hidden="true" />
            Add Project
          </Button>
        }
      />
      <Card padded={false} className="overflow-hidden">
        <ProjectFilters
          filters={filters}
          options={getProjectFilterOptions()}
          onChange={updateFilter}
        />
        {rows.length > 0 ? (
          <ProjectsTable rows={rows} />
        ) : (
          <EmptyState
            icon={FolderSearch}
            title="No projects found"
            description="Try a different search or clear the filters."
          />
        )}
      </Card>
    </>
  )
}
