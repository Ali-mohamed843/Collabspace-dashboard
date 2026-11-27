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
import { maxLength, notBefore, required, validateForm } from '@/lib/validation'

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

const attachedFiles = (form) =>
  form.getAll('files').filter((file) => file instanceof File && file.size > 0)

const PROJECT_RULES = [
  [
    'name',
    [required('Enter a project name.'), maxLength(255, 'Keep the name under 255 characters.')],
  ],
  ['priority', [required('Choose a priority.')]],
  ['description', [required('Enter a project description.')]],
  ['start_date', [required('Choose a start date.')]],
  [
    'deadline',
    [
      required('Choose an end date.'),
      notBefore('start_date', 'The end date must be on or after the start date.'),
    ],
  ],
]

const PROJECT_VALIDATION = {
  create: Object.fromEntries(PROJECT_RULES),
  update: Object.fromEntries([...PROJECT_RULES, ['status', [required('Choose a status.')]]]),
}

const PROJECT_INTENTS = {
  create: (form) => {
    const files = attachedFiles(form)
    if (files.some(isUploadTooLarge)) return TOO_LARGE
    return runAction(async () => {
      const project = await createProject(toProjectBody(form))
      if (project?.id && files.length > 0) {
        await Promise.all(files.map((file) => uploadFile({ file, projectId: project.id })))
      }
    }, PROJECT_COPY)
  },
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
  const rules = PROJECT_VALIDATION[form.get('intent')]
  const invalid = rules ? validateForm(form, rules) : null
  if (invalid) return invalid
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
