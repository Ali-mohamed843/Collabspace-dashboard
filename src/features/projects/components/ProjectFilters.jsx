import { LiveSearchInput, Select } from '@/components/ui'

export function ProjectFilters({ filters, options, onChange }) {
  return (
    <div className="mb-2 flex flex-wrap items-center gap-2">
      <LiveSearchInput
        label="Search projects"
        value={filters.search}
        onSearch={(value) => onChange('search', value)}
        variant="pill"
        className="w-full sm:w-80"
      />
      <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
        <Select
          label="Status"
          options={options.status}
          value={filters.status}
          onChange={(value) => onChange('status', value)}
          size="pill"
        />
        <Select
          label="Priority"
          options={options.priority}
          value={filters.priority}
          onChange={(value) => onChange('priority', value)}
          size="pill"
        />
      </div>
    </div>
  )
}
