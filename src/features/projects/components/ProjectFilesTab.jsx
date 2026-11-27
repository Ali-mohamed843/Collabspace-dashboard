import { useRef } from 'react'
import { FileX, Plus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import {
  Card,
  EmptyState,
  FileCard,
  FormAlert,
  buttonStyles,
  useSubmitFetcher,
} from '@/components/ui'
import { cx } from '@/lib/classes'

const RECENT_COUNT = 3

export function ProjectFilesTab({ projectId, files }) {
  const formRef = useRef(null)
  const { fetcher, pending, formError } = useSubmitFetcher({
    onSuccess: () => formRef.current?.reset(),
  })
  const recent = files.slice(0, RECENT_COUNT)

  return (
    <div className="flex flex-col gap-8">
      {recent.length > 0 ? (
        <section aria-labelledby="recent-files">
          <h2 id="recent-files" className="mb-4 text-xl font-medium text-gray-900">
            Recent Files
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((file) => (
              <li key={file.id}>
                <FileCard file={file} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section aria-labelledby="all-files">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="all-files" className="text-xl font-medium text-gray-900">
            All Files
          </h2>
          <fetcher.Form
            ref={formRef}
            method="post"
            action={ROUTES.project(projectId)}
            encType="multipart/form-data"
          >
            <input type="hidden" name="intent" value="upload-file" />
            <input type="hidden" name="projectId" value={projectId} />
            <label
              className={cx(
                buttonStyles(),
                'cursor-pointer rounded-full px-5 focus-within:ring-4 focus-within:ring-brand-100',
                pending && 'pointer-events-none opacity-60',
              )}
            >
              {pending ? 'Uploading…' : 'Upload File'}
              <Plus className="size-4" aria-hidden="true" />
              <input
                type="file"
                name="file"
                className="sr-only"
                aria-describedby="upload-limit"
                onChange={(event) => {
                  if (event.target.files?.length) fetcher.submit(event.target.form)
                }}
              />
            </label>
            <span id="upload-limit" className="sr-only">
              Files up to 20 MB.
            </span>
          </fetcher.Form>
        </div>
        <FormAlert>{formError}</FormAlert>
        {files.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {files.map((file) => (
              <li key={file.id}>
                <FileCard file={file} />
              </li>
            ))}
          </ul>
        ) : (
          <Card>
            <EmptyState icon={FileX} title="No files yet" className="py-8" />
          </Card>
        )}
      </section>
    </div>
  )
}
