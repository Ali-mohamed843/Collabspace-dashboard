import { useId, useRef, useState } from 'react'
import { CirclePlus, X } from 'lucide-react'
import { cx } from '@/lib/classes'
import { formatBytes } from '@/lib/format'

export function FileDropzone({ label, name, hint = 'Drag and drop files or click to upload' }) {
  const inputRef = useRef(null)
  const labelId = useId()
  const [files, setFiles] = useState([])
  const [over, setOver] = useState(false)

  const sync = (list) => {
    const transfer = new DataTransfer()
    list.forEach((file) => transfer.items.add(file))
    if (inputRef.current) inputRef.current.files = transfer.files
    setFiles(list)
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="text-xs font-medium text-gray-600">
        {label}
      </span>
      <label
        aria-labelledby={labelId}
        onDragOver={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          sync([...files, ...event.dataTransfer.files])
        }}
        className={cx(
          'flex min-h-28 cursor-pointer items-center rounded-control border border-dashed px-4 py-6 text-xs text-gray-500 transition-colors',
          over ? 'border-brand-500 bg-brand-50' : 'border-gray-300 hover:bg-gray-50',
        )}
      >
        <CirclePlus className="mr-2 size-4 text-gray-400" aria-hidden="true" />
        {hint}
        <input
          ref={inputRef}
          type="file"
          name={name}
          multiple
          className="sr-only"
          onChange={(event) => setFiles([...event.target.files])}
        />
      </label>
      {files.length > 0 ? (
        <ul className="flex flex-col gap-1">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-2 rounded-control bg-canvas px-3 py-1.5 text-xs text-gray-700"
            >
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="text-gray-400">{formatBytes(file.size)}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => sync(files.filter((_, position) => position !== index))}
                className="grid size-6 place-items-center rounded-control text-gray-400 hover:bg-gray-200 hover:text-gray-700"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
