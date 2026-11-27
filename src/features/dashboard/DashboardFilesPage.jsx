import { useRef } from 'react'
import { Link, useLoaderData, useSearchParams } from 'react-router'
import { ChevronRight, FileX, Plus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import {
  Card,
  EmptyState,
  FileCard,
  FormAlert,
  LiveSearchInput,
  Select,
  buttonStyles,
  useSubmitFetcher,
} from '@/components/ui'
import { cx } from '@/lib/classes'

export function DashboardFilesPage() {
  const { filters, recent, files, projects } = useLoaderData()
  const [, setSearchParams] = useSearchParams()
  const formRef = useRef(null)
  const { fetcher, pending, formError } = useSubmitFetcher({
    onSuccess: () => formRef.current?.reset(),
  })

  const updateParam = (key, value) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: key === 'search' },
    )

  return (
    <>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-1 text-sm text-gray-500"
          >
            <Link to={ROUTES.dashboard} className="hover:text-gray-800">
              Dashboard
            </Link>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span aria-current="page" className="text-gray-900">
              Files
            </span>
          </nav>
          <h1 className="text-3xl font-semibold text-gray-900">Files</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LiveSearchInput
            label="Search a file"
            value={filters.search}
            onSearch={(value) => updateParam('search', value)}
            variant="pill"
            className="w-full sm:w-56"
          />
          <Select
            label="Project"
            options={projects}
            value={filters.projectId}
            onChange={(value) => updateParam('project', value)}
            size="pill"
          />
        </div>
      </header>
      <Card className="flex flex-col gap-8 p-6">
        {recent.length > 0 ? (
          <section aria-labelledby="files-recent">
            <h2 id="files-recent" className="mb-4 text-xl font-medium text-gray-900">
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
        <section aria-labelledby="files-all">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 id="files-all" className="text-xl font-medium text-gray-900">
              All Files
            </h2>
            {filters.projectId ? (
              <fetcher.Form
                ref={formRef}
                method="post"
                action={ROUTES.project(filters.projectId)}
                encType="multipart/form-data"
              >
                <input type="hidden" name="intent" value="upload-file" />
                <input type="hidden" name="projectId" value={filters.projectId} />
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
                    onChange={(event) => {
                      if (event.target.files?.length) fetcher.submit(event.target.form)
                    }}
                  />
                </label>
              </fetcher.Form>
            ) : (
              <p className="text-xs text-gray-500">Choose a project to upload a file.</p>
            )}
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
            <EmptyState icon={FileX} title="No files found" className="py-8" />
          )}
        </section>
      </Card>
    </>
  )
}
