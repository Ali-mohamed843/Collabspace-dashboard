import { optionalText, runAction } from '@/api/action-results'
import { rememberUser } from '@/api/auth-service'
import { avatarProblem, changePassword, removeAvatar, updateProfile } from '@/api/profile-api'

const PROFILE_COPY = { invalid: 'Please fix the highlighted fields.' }
const PASSWORD_COPY = { invalid: 'Check your current password and the new one.' }
const MIN_PASSWORD_LENGTH = 8

const invalid = (field, message) => ({
  ok: false,
  formError: 'Please fix the highlighted fields.',
  fieldErrors: { [field]: message },
})

const PROFILE_INTENTS = {
  profile: (form) => {
    const avatar = form.get('avatar')
    const hasAvatar = avatar instanceof File && avatar.size > 0
    const problem = hasAvatar ? avatarProblem(avatar) : null
    if (problem) return invalid('avatar', problem)

    return runAction(async () => {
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
  },
  'remove-avatar': () =>
    runAction(async () => {
      const user = await removeAvatar()
      if (user) rememberUser(user)
    }),
  password: (form) => {
    const password = String(form.get('password') ?? '')
    if (password.length < MIN_PASSWORD_LENGTH) {
      return invalid('password', `Use at least ${MIN_PASSWORD_LENGTH} characters.`)
    }
    if (password !== form.get('password_confirmation')) {
      return invalid('password_confirmation', "The passwords don't match.")
    }
    return runAction(
      () =>
        changePassword({ currentPassword: String(form.get('current_password') ?? ''), password }),
      PASSWORD_COPY,
      { new_password: 'password', new_password_confirmation: 'password_confirmation' },
    )
  },
}

export async function profileAction({ request }) {
  const form = await request.formData()
  const intent = PROFILE_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}
