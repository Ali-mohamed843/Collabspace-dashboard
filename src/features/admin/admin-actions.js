import { optionalNumber, optionalText, runAction } from '@/api/action-results'
import { updateAiSettings } from '@/api/admin-api'
import { createUser, deleteUser, updateUser } from '@/api/users-api'
import { toSettingValue } from '@/features/admin/admin-selectors'

const FORM_COPY = { invalid: 'Please fix the highlighted fields.' }
const MIN_PASSWORD_LENGTH = 8

const profileFields = (form) => ({
  role: form.get('role'),
  status: form.get('status'),
  job_title: optionalText(form.get('job_title')) ?? null,
  years_of_experience: optionalNumber(form.get('years_of_experience')) ?? 0,
})

const ADMIN_INTENTS = {
  'create-user': (form) => {
    const password = String(form.get('password') ?? '')
    if (password.length < MIN_PASSWORD_LENGTH) {
      return {
        ok: false,
        formError: 'Please fix the highlighted fields.',
        fieldErrors: { password: `Use at least ${MIN_PASSWORD_LENGTH} characters.` },
      }
    }
    return runAction(
      () =>
        createUser({
          name: String(form.get('name') ?? '').trim(),
          email: String(form.get('email') ?? '').trim(),
          password,
          password_confirmation: password,
          ...profileFields(form),
        }),
      FORM_COPY,
    )
  },
  'update-user': (form) =>
    runAction(() => updateUser(form.get('userId'), profileFields(form)), FORM_COPY),
  'delete-user': (form) => runAction(() => deleteUser(form.get('userId'))),
  'ai-settings': (form) => {
    const settings = form.getAll('setting_key').map((key) => ({
      key,
      value: toSettingValue(form.get(`type:${key}`), form.get(`setting:${key}`)),
    }))
    return runAction(() => updateAiSettings(settings), FORM_COPY, { settings: 'settings' })
  },
}

export async function adminAction({ request }) {
  const form = await request.formData()
  const intent = ADMIN_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}
