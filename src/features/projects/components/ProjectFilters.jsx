import { Form } from 'react-router'
import { SearchInput, Select } from '@/components/ui'

export function ProjectFilters({ filters, options, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 p-4">
      <Form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          onChange('search', new FormData(event.currentTarget).get('search'))
        }}
        className="w-full sm:w-64"
      >
        <SearchInput
          key={filters.search}
          label="Search projects (press Enter)"
          name="search"
          defaultValue={filters.search}
          className="w-full"
        />
      </Form>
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
      </div>
    </div>
  )
}
