import { redirect } from 'react-router'
import { forgotPassword, resetPassword, verifyResetOtp } from '@/api/auth-api'
import { signIn, signUp } from '@/api/auth-service'
import { getGoogleRedirect } from '@/api/auth-api'
import {
  buildDirectGoogleUrl,
  isGoogleAuthUrl,
  rememberBackendAttempt,
  usesDirectGoogleFlow,
} from '@/api/google-oauth'
import { isApiError } from '@/api/api-error'
import { describeError } from '@/api/error-messages'
import { ROUTES, safeNextPath } from '@/app/routes'

const SERVER_FIELDS = {
  name: 'fullName',
  password_confirmation: 'password',
}

const SIGN_IN_COPY = {
  unauthorized: 'Email or password is incorrect.',
  invalid: 'Email or password is incorrect.',
}

const SIGN_UP_COPY = {
  invalid: 'Please fix the highlighted fields.',
}

const RESET_COPY = {
  invalid: 'Please fix the highlighted fields.',
}

const toFormFields = (fieldErrors) =>
  Object.fromEntries(
    Object.entries(fieldErrors).map(([field, message]) => [SERVER_FIELDS[field] ?? field, message]),
  )

const failure = (error, copy, extra = {}) => ({
  ...extra,
  formError: describeError(error, copy),
  fieldErrors: isApiError(error) ? toFormFields(error.fieldErrors) : {},
})

const cleanEmail = (email) => String(email ?? '').trim()

export async function signInAction({ request }) {
  const { email, password, remember, next } = await request.json()
  try {
    await signIn({ email: cleanEmail(email), password, remember: Boolean(remember) })
  } catch (error) {
    return { formError: describeError(error, SIGN_IN_COPY), fieldErrors: {} }
  }
  return redirect(safeNextPath(next))
}

export async function signUpAction({ request }) {
  const { fullName, email, password, remember } = await request.json()
  try {
    await signUp({
      name: String(fullName ?? '').trim(),
      email: cleanEmail(email),
      password,
      remember: Boolean(remember),
    })
  } catch (error) {
    return failure(error, SIGN_UP_COPY)
  }
  return redirect(ROUTES.dashboard)
}

const RESET_STEPS = {
  request: async ({ email }) => {
    await forgotPassword({ email })
    return { step: 'code', email, codeSentAt: Date.now() }
  },
  verify: async ({ email, otp }) => {
    await verifyResetOtp({ email, otp })
    return { step: 'password', email, otp }
  },
  reset: async ({ email, otp, password }) => {
    await resetPassword({ email, otp, password })
    return redirect(`${ROUTES.signIn}?reset=1`)
  },
}

const STEP_OF_INTENT = {
  request: 'email',
  verify: 'code',
  reset: 'password',
}

const stepAfterFailure = (intent, error, codeSentAt) => {
  if (intent === 'request' && codeSentAt) return 'code'
  if (intent === 'reset' && isApiError(error) && error.fieldErrors.otp) return 'code'
  return STEP_OF_INTENT[intent]
}

export async function passwordResetAction({ request }) {
  const { intent, email, otp, password, codeSentAt } = await request.json()
  const runStep = RESET_STEPS[intent]
  if (!runStep) return { step: 'email', formError: describeError(null), fieldErrors: {} }

  const values = { email: cleanEmail(email), otp: String(otp ?? '').trim(), password }
  try {
    return await runStep(values)
  } catch (error) {
    return failure(error, RESET_COPY, {
      step: stepAfterFailure(intent, error, codeSentAt),
      email: values.email,
      otp: values.otp,
      codeSentAt,
    })
  }
}

const GOOGLE_START_COPY = {
  server: "Google sign-in isn't available right now. Please use your email and password.",
  notFound: "Google sign-in isn't available right now. Please use your email and password.",
}

const GOOGLE_UNAVAILABLE = {
  formError: "Google sign-in isn't set up correctly yet. Please use your email and password.",
}

export async function googleStartAction({ request }) {
  const form = await request.formData()
  const attempt = {
    remember: form.get('remember') !== 'false',
    next: safeNextPath(form.get('next')),
  }

  if (usesDirectGoogleFlow()) {
    return redirect(
      buildDirectGoogleUrl({
        ...attempt,
        redirectUri: `${window.location.origin}${ROUTES.googleCallback}`,
      }),
    )
  }

  let url
  try {
    url = (await getGoogleRedirect())?.authorization_url
  } catch (error) {
    return { formError: describeError(error, GOOGLE_START_COPY) }
  }
  if (!isGoogleAuthUrl(url)) return GOOGLE_UNAVAILABLE
  rememberBackendAttempt(attempt)
  return redirect(url)
}
