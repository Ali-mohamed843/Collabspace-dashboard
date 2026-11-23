import { SearchInput, Select, Toggle } from '@/components/ui'

export function TaskFilters({ filters, options, onChange }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      <SearchInput
        label="Search tasks"
        value={filters.query}
        onChange={(event) => onChange('query', event.target.value)}
        className="w-full sm:w-64"
      />
      <Select
        label="Project"
        options={options.project}
        value={filters.project}
        onChange={(value) => onChange('project', value)}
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
