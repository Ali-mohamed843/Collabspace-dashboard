import { redirect } from 'react-router'
import { optionalText, runAction } from '@/api/action-results'
import { formValues } from '@/api/mappers'
import {
  assignTeamMembers,
  createTeam,
  deleteTeam,
  removeTeamMember,
  updateTeam,
} from '@/api/teams-api'
import { ROUTES } from '@/app/routes'

const TEAM_COPY = { invalid: 'Please fix the highlighted fields.' }

const teamBody = (form) => ({
  name: String(form.get('name') ?? '').trim(),
  description: optionalText(form.get('description')) ?? null,
})

const TEAM_INTENTS = {
  create: (form) =>
    runAction(async () => {
      const team = await createTeam(teamBody(form))
      return { teamId: team?.id ?? null }
    }, TEAM_COPY),
  update: (form) => runAction(() => updateTeam(form.get('teamId'), teamBody(form)), TEAM_COPY),
  delete: (form) => runAction(() => deleteTeam(form.get('teamId'))),
  'add-members': (form) => {
    const role = form.get('role_in_team')
    const members = formValues(form, 'members').map((userId) => ({
      user_id: userId,
      role_in_team: role,
    }))
    if (members.length === 0) {
      return { ok: false, formError: 'Pick at least one person.', fieldErrors: {} }
    }
    return runAction(() => assignTeamMembers(form.get('teamId'), members), TEAM_COPY)
  },
  'change-role': (form) =>
    runAction(() =>
      assignTeamMembers(form.get('teamId'), [
        { user_id: Number(form.get('userId')), role_in_team: form.get('role_in_team') },
      ]),
    ),
  'remove-member': (form) =>
    runAction(() => removeTeamMember(form.get('teamId'), form.get('userId'))),
}

const runIntent = (form) => {
  const intent = TEAM_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}

export async function teamsAction({ request }) {
  const form = await request.formData()
  const result = await runIntent(form)
  if (form.get('intent') === 'create' && result.ok && result.teamId) {
    return redirect(ROUTES.team(result.teamId))
  }
  return result
}

export async function teamDetailAction({ request }) {
  const form = await request.formData()
  const result = await runIntent(form)
  if (form.get('intent') === 'delete' && result.ok) return redirect(ROUTES.teams)
  return result
}
