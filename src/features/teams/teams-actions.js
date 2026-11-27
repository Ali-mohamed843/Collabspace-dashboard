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
import { maxLength, required, validateForm } from '@/lib/validation'

const TEAM_COPY = { invalid: 'Please fix the highlighted fields.' }

const teamBody = (form) => ({
  name: String(form.get('name') ?? '').trim(),
  description: optionalText(form.get('description')) ?? null,
})

const TEAM_RULES = {
  name: [required('Enter a team name.'), maxLength(255, 'Keep the name under 255 characters.')],
  description: [maxLength(1000, 'Keep the description under 1000 characters.')],
}

const TEAM_VALIDATION = { create: TEAM_RULES, update: TEAM_RULES }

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
  const rules = TEAM_VALIDATION[form.get('intent')]
  const invalid = rules ? validateForm(form, rules) : null
  if (invalid) return invalid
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
