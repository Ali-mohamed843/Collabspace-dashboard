import { SearchInput, Select } from '@/components/ui'

export function ProjectFilters({ filters, options, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 p-4">
      <SearchInput
        label="Search projects"
        value={filters.query}
        onChange={(event) => onChange('query', event.target.value)}
        className="w-full sm:w-64"
      />
      <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
        <Select
          label="Status"
          options={options.status}
          value={filters.status}
          onChange={(value) => onChange('status', value)}
        />
        <Select
          label="Priority"
          options={options.priority}
          value={filters.priority}
          onChange={(value) => onChange('priority', value)}
        />
        <Select
          label="Sort by"
          options={options.sort}
          value={filters.sort}
          onChange={(value) => onChange('sort', value)}
        />
      </div>
    </div>
  )
}
