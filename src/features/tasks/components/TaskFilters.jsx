import { SearchInput, Select, Toggle } from '@/components/ui'

export function TaskFilters({ filters, options, projects, projectId, onChange, onProjectChange }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      <Select label="Project" options={projects} value={projectId} onChange={onProjectChange} />
      <SearchInput
        label="Search tasks"
        value={filters.query}
        onChange={(event) => onChange('query', event.target.value)}
        className="w-full sm:w-64"
      />
      <Select
        label="Priority"
        options={options.priority}
        value={filters.priority}
        onChange={(value) => onChange('priority', value)}
      />
      <Toggle
        label="Only my tasks"
        checked={filters.mineOnly}
        onChange={(value) => onChange('mineOnly', value)}
      />
    </div>
  )
}
