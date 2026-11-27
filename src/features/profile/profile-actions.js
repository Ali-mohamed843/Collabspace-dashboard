import { optionalText, runAction } from '@/api/action-results'
import { rememberUser } from '@/api/auth-service'
import { avatarProblem, changePassword, removeAvatar, updateProfile } from '@/api/profile-api'
import { matches, maxLength, minLength, required, validateForm } from '@/lib/validation'

const PROFILE_COPY = { invalid: 'Please fix the highlighted fields.' }
const PASSWORD_COPY = { invalid: 'Check your current password and the new one.' }
const PASSWORD_FIELDS = {
  new_password: 'password',
  new_password_confirmation: 'password_confirmation',
}
const MIN_PASSWORD_LENGTH = 8
const PASSWORD_INPUTS = ['current_password', 'password', 'password_confirmation']

const PROFILE_RULES = {
  name: [required('Enter your full name.'), maxLength(255, 'Keep the name under 255 characters.')],
  about: [maxLength(1000, 'Keep this under 1000 characters.')],
}

const PASSWORD_RULES = {
  current_password: [required('Enter your current password.')],
  password: [
    required('Enter a new password.'),
    minLength(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters.`),
  ],
  password_confirmation: [
    required('Confirm the new password.'),
    matches('password', "The passwords don't match."),
  ],
}

const wantsPasswordChange = (form) =>
  PASSWORD_INPUTS.some((field) => String(form.get(field) ?? '') !== '')

async function saveProfile(form) {
  const avatar = form.get('avatar')
  const hasAvatar = avatar instanceof File && avatar.size > 0
  const changingPassword = wantsPasswordChange(form)
  const invalid = validateForm(form, {
    ...PROFILE_RULES,
    ...(changingPassword ? PASSWORD_RULES : {}),
  })
  const photoProblem = hasAvatar ? avatarProblem(avatar) : null
  if (invalid || photoProblem) {
    return {
      ok: false,
      validationOnly: true,
      formError: null,
      fieldErrors: { ...invalid?.fieldErrors, ...(photoProblem ? { avatar: photoProblem } : {}) },
    }
  }

  const saved = await runAction(async () => {
    const user = await updateProfile({
      name: String(form.get('name') ?? '').trim(),
      jobTitle: optionalText(form.get('job_title')) ?? '',
      yearsOfExperience: Number(form.get('years_of_experience')) || 0,
      phone: optionalText(form.get('phone')) ?? '',
      about: optionalText(form.get('about')) ?? '',
      avatar: hasAvatar ? avatar : null,
    })
    if (user) rememberUser(user)
  }, PROFILE_COPY)
  if (!saved.ok || !changingPassword) return { ...saved, passwordChanged: false }

  const changed = await runAction(
    () =>
      changePassword({
        currentPassword: String(form.get('current_password') ?? ''),
        password: String(form.get('password') ?? ''),
      }),
    PASSWORD_COPY,
    PASSWORD_FIELDS,
  )
  return { ...changed, passwordChanged: changed.ok }
}

const PROFILE_INTENTS = {
  save: saveProfile,
  'remove-avatar': () =>
    runAction(async () => {
      const user = await removeAvatar()
      if (user) rememberUser(user)
    }),
}

export async function profileAction({ request }) {
  const form = await request.formData()
  const intent = PROFILE_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}
