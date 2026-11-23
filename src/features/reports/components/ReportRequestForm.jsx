import { CalendarDays } from 'lucide-react'
import { Button, Card, CardHeader, Select, TextField, Textarea } from '@/components/ui'

export function ReportRequestForm({ types }) {
  return (
    <Card>
      <CardHeader title="Submit a detailed report" />
      <p className="-mt-3 mb-4 text-xs text-gray-500">Report requests are coming soon.</p>
      <form className="flex flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
        <fieldset disabled className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <span aria-hidden="true" className="text-xs font-medium text-gray-600">
              Report type
            </span>
            <Select label="Report type" options={types} value={types[0].value} disabled />
          </div>
          <Textarea label="Note" placeholder="Add a note" />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Start date" type="date" icon={CalendarDays} />
            <TextField label="End date" type="date" icon={CalendarDays} />
          </div>
          <Button type="submit" className="self-end">
            Submit
          </Button>
        </fieldset>
      </form>
    </Card>
  )
}
