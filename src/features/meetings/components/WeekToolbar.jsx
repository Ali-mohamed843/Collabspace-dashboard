import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button, IconButton, Select } from '@/components/ui'

export function WeekToolbar({
  label,
  projects,
  projectId,
  onProjectChange,
  onPrevious,
  onNext,
  onToday,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 p-4">
      <IconButton label="Previous week" icon={ChevronLeft} onClick={onPrevious} />
      <h2 className="min-w-36 text-center text-base font-semibold text-gray-900">{label}</h2>
      <IconButton label="Next week" icon={ChevronRight} onClick={onNext} />
      <Button variant="secondary" size="sm" onClick={onToday}>
        Today
      </Button>
      <Select
        label="Project"
        options={projects}
        value={projectId}
        onChange={onProjectChange}
        className="ml-auto"
      />
    </div>
  )
}
