import { readForm, runAction } from '@/api/action-results'
import { deleteFile, downloadFileBlob } from '@/api/files-api'

const SAFE_NAME = /[^\w.\- ()]+/g
const FALLBACK_NAME = 'download'

const saveBlob = (blob, name) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = String(name || FALLBACK_NAME).replace(SAFE_NAME, '_')
  link.rel = 'noopener'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

export async function fileDownloadAction({ request, params }) {
  const { name } = await readForm(request)
  return runAction(async () => saveBlob(await downloadFileBlob(params.fileId), name))
}

export const fileDeleteAction = ({ params }) => runAction(() => deleteFile(params.fileId))
