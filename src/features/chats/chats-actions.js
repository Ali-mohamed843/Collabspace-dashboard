import { optionalNumber, runAction } from '@/api/action-results'
import { deleteMessage, editMessage, sendMessage } from '@/api/chat-api'
import { isUploadTooLarge, uploadFile } from '@/api/files-api'
import { required, validateForm } from '@/lib/validation'

const MESSAGE_COPY = { invalid: "The message couldn't be sent. Check it and try again." }
const TOO_LARGE = { ok: false, formError: 'Files must be 20 MB or smaller.', fieldErrors: {} }

const textOf = (form) => String(form.get('message') ?? '').trim()

async function send(form, projectId) {
  const file = form.get('file')
  const hasFile = file instanceof File && file.size > 0
  if (hasFile && isUploadTooLarge(file)) return TOO_LARGE

  return runAction(async () => {
    const uploaded = hasFile ? await uploadFile({ file, projectId }) : null
    await sendMessage(projectId, {
      message: textOf(form) || uploaded?.name || file.name,
      parentId: optionalNumber(form.get('parentId')),
      fileId: uploaded?.id,
    })
  }, MESSAGE_COPY)
}

const CHAT_INTENTS = {
  send: (form, projectId) => send(form, projectId),
  edit: (form) =>
    validateForm(form, { message: [required('The message can’t be empty.')] }) ??
    runAction(() => editMessage(form.get('messageId'), textOf(form)), MESSAGE_COPY),
  delete: (form) => runAction(() => deleteMessage(form.get('messageId'))),
}

export async function chatsAction({ request, params }) {
  const form = await request.formData()
  const intent = CHAT_INTENTS[form.get('intent')]
  if (!intent || !params.chatId) {
    return { ok: false, formError: 'Unknown action.', fieldErrors: {} }
  }
  return intent(form, params.chatId)
}
