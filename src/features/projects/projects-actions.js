import { redirect } from 'react-router'
import { optionalText, runAction } from '@/api/action-results'
import { isUploadTooLarge, uploadFile } from '@/api/files-api'
import { formValues } from '@/api/mappers'
import {
  assignProjectTeams,
  createProject,
  deleteProject,
  removeProjectTeam,
  updateProject,
} from '@/api/projects-api'
import { ROUTES } from '@/app/routes'

const PROJECT_COPY = { invalid: 'Please fix the highlighted fields.' }
const UPLOAD_COPY = { invalid: "This file can't be uploaded. Check its type and size." }
const TOO_LARGE = { ok: false, formError: 'Files must be 20 MB or smaller.', fieldErrors: {} }

const toProjectBody = (form) => ({
  name: String(form.get('name') ?? '').trim(),
  description: optionalText(form.get('description')) ?? null,
  start_date: optionalText(form.get('start_date')) ?? null,
  deadline: optionalText(form.get('deadline')) ?? null,
  priority: form.get('priority'),
  status: form.get('status'),
  teams: formValues(form, 'teams'),
})

const PROJECT_INTENTS = {
  create: (form) => runAction(() => createProject(toProjectBody(form)), PROJECT_COPY),
  update: (form) =>
    runAction(() => {
      const { teams, ...changes } = toProjectBody(form)
      const projectId = form.get('projectId')
      const selected = new Set(teams)
      const removed = formValues(form, 'previousTeams').filter((teamId) => !selected.has(teamId))
      return Promise.all([
        updateProject(projectId, changes),
        teams.length > 0 ? assignProjectTeams(projectId, teams) : null,
        ...removed.map((teamId) => removeProjectTeam(projectId, teamId)),
      ])
    }, PROJECT_COPY),
  delete: (form) => runAction(() => deleteProject(form.get('projectId'))),
  'assign-teams': (form) =>
    runAction(() => assignProjectTeams(form.get('projectId'), formValues(form, 'teams'))),
  'remove-team': (form) =>
    runAction(() => removeProjectTeam(form.get('projectId'), form.get('teamId'))),
  'upload-file': (form) => {
    const file = form.get('file')
    if (file instanceof File && isUploadTooLarge(file)) return TOO_LARGE
    return runAction(
      () =>
        uploadFile({
          file,
          projectId: form.get('projectId'),
          name: optionalText(form.get('name')),
        }),
      UPLOAD_COPY,
    )
  },
}

const runIntent = async (request) => {
  const form = await request.formData()
  const intent = PROJECT_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}

export const projectsAction = ({ request }) => runIntent(request)

export async function projectDetailAction({ request }) {
  const result = await runIntent(request.clone())
  const intent = (await request.formData()).get('intent')
  if (intent === 'delete' && result.ok) return redirect(ROUTES.projects)
  return result
}
