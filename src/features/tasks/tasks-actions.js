import { optionalNumber, optionalText, runAction } from '@/api/action-results'
import { isUploadTooLarge, uploadFile } from '@/api/files-api'
import { createTask, deleteTask, updateTask, updateTaskStatus } from '@/api/tasks-api'
import { maxLength, required, validateForm } from '@/lib/validation'

const TASK_COPY = { invalid: 'Please fix the highlighted fields.' }
const TOO_LARGE = { ok: false, formError: 'Files must be 20 MB or smaller.', fieldErrors: {} }

const attachedFiles = (form) =>
  form.getAll('files').filter((file) => file instanceof File && file.size > 0)

const toTaskBody = (form) => ({
  name: String(form.get('name') ?? '').trim(),
  description: optionalText(form.get('description')) ?? null,
  priority: form.get('priority'),
  status: form.get('status'),
  due_date: optionalText(form.get('due_date')) ?? null,
  assigned_to: optionalNumber(form.get('assigned_to')) ?? null,
})

const TASK_RULES = {
  name: [required('Enter a task name.'), maxLength(255, 'Keep the name under 255 characters.')],
  description: [required('Enter a task description.')],
  priority: [required('Choose a priority.')],
  status: [required('Choose a status.')],
  due_date: [required('Choose an end date.')],
}

const TASK_VALIDATION = { create: TASK_RULES, update: TASK_RULES }

const TASK_INTENTS = {
  create: (form) => {
    const files = attachedFiles(form)
    if (files.some(isUploadTooLarge)) return TOO_LARGE
    const projectId = Number(form.get('projectId'))
    return runAction(async () => {
      const task = await createTask({ ...toTaskBody(form), project_id: projectId })
      if (task?.id && files.length > 0) {
        await Promise.all(files.map((file) => uploadFile({ file, projectId, taskId: task.id })))
      }
    }, TASK_COPY)
  },
  update: (form) => runAction(() => updateTask(form.get('taskId'), toTaskBody(form)), TASK_COPY),
  status: (form) => runAction(() => updateTaskStatus(form.get('taskId'), form.get('status'))),
  delete: (form) => runAction(() => deleteTask(form.get('taskId'))),
}

export async function tasksAction({ request }) {
  const form = await request.formData()
  const rules = TASK_VALIDATION[form.get('intent')]
  const invalid = rules ? validateForm(form, rules) : null
  if (invalid) return invalid
  const intent = TASK_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}
