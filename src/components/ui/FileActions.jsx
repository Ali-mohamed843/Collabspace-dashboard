import { Download, LoaderCircle } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { ConfirmAction } from '@/components/ui/ConfirmAction'
import { IconButton } from '@/components/ui/IconButton'
import { useSubmitFetcher } from '@/components/ui/use-submit-fetcher'

export function FileActions({ file, canDelete = false }) {
  const { fetcher, pending, formError } = useSubmitFetcher()

  return (
    <div className="flex shrink-0 items-center">
      <fetcher.Form method="post" action={ROUTES.fileDownload(file.id)}>
        <input type="hidden" name="name" value={file.name} />
        <IconButton
          type="submit"
          label={formError ? `Download failed. Retry ${file.name}` : `Download ${file.name}`}
          icon={pending ? LoaderCircle : Download}
          disabled={pending}
          className={formError ? 'text-danger-700' : undefined}
        />
      </fetcher.Form>
      {canDelete ? (
        <ConfirmAction
          label={`Delete ${file.name}`}
          title="Delete file?"
          description={`"${file.name}" will be removed for everyone. This can't be undone.`}
          action={ROUTES.file(file.id)}
          fields={{ intent: 'delete' }}
          triggerClassName="text-danger-500 hover:bg-danger-50 hover:text-danger-700"
        />
      ) : null}
    </div>
  )
}
