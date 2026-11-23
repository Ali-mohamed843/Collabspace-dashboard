import { optionalNumber, optionalText, runAction } from '@/api/action-results'
import { createTask, deleteTask, updateTask, updateTaskStatus } from '@/api/tasks-api'

const TASK_COPY = { invalid: 'Please fix the highlighted fields.' }

const toTaskBody = (form) => ({
  name: String(form.get('name') ?? '').trim(),
  description: optionalText(form.get('description')) ?? null,
  priority: form.get('priority'),
  status: form.get('status'),
  due_date: optionalText(form.get('due_date')) ?? null,
  assigned_to: optionalNumber(form.get('assigned_to')) ?? null,
})

const TASK_INTENTS = {
  create: (form) =>
    runAction(
      () => createTask({ ...toTaskBody(form), project_id: Number(form.get('projectId')) }),
      TASK_COPY,
    ),
  update: (form) => runAction(() => updateTask(form.get('taskId'), toTaskBody(form)), TASK_COPY),
  status: (form) => runAction(() => updateTaskStatus(form.get('taskId'), form.get('status'))),
  delete: (form) => runAction(() => deleteTask(form.get('taskId'))),
}

export async function tasksAction({ request }) {
  const form = await request.formData()
  const intent = TASK_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}
