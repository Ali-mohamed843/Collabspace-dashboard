import { useState } from 'react'
import { LiveSearchInput } from '@/components/ui'
import { TaskColumn } from '@/features/profile/components/TaskColumn'
import { filterByText } from '@/lib/text-search'

const taskText = (task) => `${task.title} ${task.projectName}`

export function TasksTab({ lists }) {
  const [query, setQuery] = useState('')

  return (
    <div className="flex flex-col gap-4">
      <LiveSearchInput
        label="Search my tasks"
        value={query}
        onSearch={setQuery}
        className="w-full sm:w-72"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <TaskColumn
          title="To do"
          tone="neutral"
          tasks={filterByText(lists.todo, query, taskText)}
          emptyText={query ? 'No open tasks match.' : 'Nothing left to do.'}
        />
        <TaskColumn
          title="Done"
          tone="success"
          done
          tasks={filterByText(lists.done, query, taskText)}
          emptyText={query ? 'No finished tasks match.' : 'No finished tasks yet.'}
        />
      </div>
    </div>
  )
}
