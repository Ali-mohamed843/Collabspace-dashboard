import { useState } from 'react'
import { FileX } from 'lucide-react'
import { Card, EmptyState, FileCard, LiveSearchInput } from '@/components/ui'
import { filterByText } from '@/lib/text-search'

export function FilesTab({ files }) {
  const [query, setQuery] = useState('')
  const visible = filterByText(files, query, (file) => `${file.name} ${file.projectName ?? ''}`)

  if (files.length === 0) {
    return (
      <Card>
        <EmptyState icon={FileX} title="No files yet" className="py-8" />
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <LiveSearchInput
        label="Search my files"
        value={query}
        onSearch={setQuery}
        className="w-full sm:w-72"
      />
      {visible.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500">No files match "{query}".</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((file) => (
            <li key={file.id}>
              <FileCard file={file} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
