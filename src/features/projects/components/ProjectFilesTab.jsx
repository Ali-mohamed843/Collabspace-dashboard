import { useRef } from 'react'
import { FileX, Upload } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Button, Card, EmptyState, FileList, FormAlert, useSubmitFetcher } from '@/components/ui'

export function ProjectFilesTab({ projectId, files }) {
  const formRef = useRef(null)
  const { fetcher, pending, formError } = useSubmitFetcher({
    onSuccess: () => formRef.current?.reset(),
  })

  return (
    <Card className="flex max-w-2xl flex-col gap-4">
      <fetcher.Form
        ref={formRef}
        method="post"
        action={ROUTES.project(projectId)}
        encType="multipart/form-data"
        className="flex flex-wrap items-center gap-3 rounded-control border border-dashed border-gray-200 p-3"
      >
        <input type="hidden" name="intent" value="upload-file" />
        <input type="hidden" name="projectId" value={projectId} />
        <label className="min-w-0 flex-1 text-sm text-gray-600">
          <span className="sr-only">Choose a file to upload (max 20 MB)</span>
          <input
            type="file"
            name="file"
            required
            className="w-full text-sm file:mr-3 file:rounded-control file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-brand-700"
          />
        </label>
        <Button type="submit" size="sm" disabled={pending}>
          <Upload className="size-4" aria-hidden="true" />
          {pending ? 'Uploading…' : 'Upload'}
        </Button>
        <p className="w-full text-xs text-gray-500">Up to 20 MB.</p>
      </fetcher.Form>
      <FormAlert>{formError}</FormAlert>
      {files.length > 0 ? (
        <FileList files={files} />
      ) : (
        <EmptyState icon={FileX} title="No files yet" className="py-8" />
      )}
    </Card>
  )
}
