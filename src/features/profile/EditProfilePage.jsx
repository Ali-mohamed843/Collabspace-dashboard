import { useEffect, useId, useRef, useState } from 'react'
import { useLoaderData } from 'react-router'
import { Check, Mail, PencilLine, UserRound } from 'lucide-react'
import { Avatar, Button, FormAlert, useSubmitFetcher } from '@/components/ui'
import { PasswordField } from '@/features/profile/components/PasswordField'
import { PhoneField } from '@/features/profile/components/PhoneField'
import { PROFILE_INPUT, ProfileField } from '@/features/profile/components/ProfileField'
import { SettingsSection } from '@/features/profile/components/SettingsSection'
import { cx } from '@/lib/classes'

const PASSWORD_INPUTS = ['current_password', 'password', 'password_confirmation']

export function EditProfilePage() {
  const profile = useLoaderData()
  const formRef = useRef(null)
  const aboutId = useId()
  const [preview, setPreview] = useState(null)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher({
    onSuccess: () => {
      for (const name of PASSWORD_INPUTS) {
        const input = formRef.current?.elements.namedItem(name)
        if (input) input.value = ''
      }
    },
  })
  const remover = useSubmitFetcher({ onSuccess: () => setPreview(null) })
  const result = fetcher.state === 'idle' ? fetcher.data : null

  useEffect(() => () => (preview ? URL.revokeObjectURL(preview) : undefined), [preview])

  const avatarUser = preview ? { ...profile.user, avatarUrl: preview } : profile.user

  return (
    <fetcher.Form ref={formRef} method="post" encType="multipart/form-data" noValidate>
      <input type="hidden" name="intent" value="save" />
      <header className="mb-8 flex flex-wrap items-center gap-4">
        <div className="relative">
          <Avatar user={avatarUser} size="lg" />
          <label
            title="Change photo"
            className="absolute right-0 bottom-0 grid size-6 cursor-pointer place-items-center rounded-full bg-surface text-brand-600 shadow-card ring-1 ring-gray-200 transition-colors focus-within:ring-2 focus-within:ring-brand-500 hover:bg-brand-50"
          >
            <PencilLine className="size-3.5" aria-hidden="true" />
            <span className="sr-only">Change photo (JPG, PNG or WebP, up to 2 MB)</span>
            <input
              type="file"
              name="avatar"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                setPreview(file ? URL.createObjectURL(file) : null)
              }}
            />
          </label>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
          {fieldErrors.avatar ? (
            <p className="mt-1 text-xs text-danger-700">{fieldErrors.avatar}</p>
          ) : null}
          {profile.hasAvatar && !preview ? (
            <button
              type="button"
              disabled={remover.pending}
              onClick={() =>
                remover.fetcher.submit({ intent: 'remove-avatar' }, { method: 'post' })
              }
              className="mt-1 text-xs font-medium text-gray-500 hover:text-danger-700"
            >
              {remover.pending ? 'Removing photo…' : 'Remove photo'}
            </button>
          ) : null}
        </div>
      </header>

      <SettingsSection
        title="Personal Info"
        description="You can change your personal information settings here."
      >
        <ProfileField label="Full Name" icon={UserRound} error={fieldErrors.name}>
          {(field) => (
            <input
              {...field}
              name="name"
              maxLength={255}
              autoComplete="name"
              defaultValue={profile.name}
              className={PROFILE_INPUT}
            />
          )}
        </ProfileField>
        <ProfileField label="Email Address" icon={Mail}>
          {(field) => (
            <input
              {...field}
              readOnly
              value={profile.email}
              title="Email can't be changed here"
              className={PROFILE_INPUT}
            />
          )}
        </ProfileField>
        <PhoneField name="phone" defaultValue={profile.phone} error={fieldErrors.phone} />
        <ProfileField label="Availability Status">
          {(field) => (
            <input
              {...field}
              readOnly
              value={profile.status}
              placeholder="Not set"
              title="Availability is set by your workspace"
              className={PROFILE_INPUT}
            />
          )}
        </ProfileField>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor={aboutId} className="text-xs font-semibold text-gray-900">
            About
          </label>
          <textarea
            id={aboutId}
            name="about"
            rows={2}
            defaultValue={profile.about}
            aria-invalid={fieldErrors.about ? true : undefined}
            className={cx(
              'resize-y rounded-[1.25rem] border bg-surface px-3.5 py-2.5 text-sm text-gray-700 transition-colors focus:ring-4 focus:outline-none',
              fieldErrors.about
                ? 'border-danger-500 focus:ring-danger-50'
                : 'border-gray-300 focus:border-brand-500 focus:ring-brand-100',
            )}
          />
          {fieldErrors.about ? (
            <p className="text-xs text-danger-700">{fieldErrors.about}</p>
          ) : null}
        </div>
        <PasswordField
          label="Current Password"
          name="current_password"
          placeholder="Enter your current password"
          autoComplete="current-password"
          error={fieldErrors.current_password}
        />
        <PasswordField
          label="New Password"
          name="password"
          placeholder="Enter a new password"
          autoComplete="new-password"
          error={fieldErrors.password}
        />
        <PasswordField
          label="Confirm New Password"
          name="password_confirmation"
          placeholder="Confirm your new password"
          autoComplete="new-password"
          error={fieldErrors.password_confirmation}
        />
      </SettingsSection>

      <SettingsSection title="Experience" description="You can change Experience settings here.">
        <ProfileField label="Job Title" error={fieldErrors.job_title}>
          {(field) => (
            <input
              {...field}
              name="job_title"
              defaultValue={profile.jobTitle}
              className={PROFILE_INPUT}
            />
          )}
        </ProfileField>
        <ProfileField label="Years of Experience" error={fieldErrors.years_of_experience}>
          {(field) => (
            <>
              <input
                {...field}
                name="years_of_experience"
                type="number"
                min={0}
                max={60}
                defaultValue={profile.yearsOfExperience}
                className={cx(
                  PROFILE_INPUT,
                  'w-auto min-w-[1ch] flex-none field-sizing-content [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
                )}
              />
              <span className="text-sm text-gray-700">Years</span>
            </>
          )}
        </ProfileField>
        <ProfileField label="Current Team / Project" className="sm:col-span-2">
          {(field) => (
            <input
              {...field}
              readOnly
              value={profile.currentWork}
              placeholder="No current project"
              className={PROFILE_INPUT}
            />
          )}
        </ProfileField>
      </SettingsSection>

      <div className="mt-4 flex flex-col gap-3 border-t border-gray-200 pt-6">
        <FormAlert>{formError ?? remover.formError}</FormAlert>
        {result?.ok ? (
          <FormAlert tone="success">
            {result.passwordChanged ? 'Profile and password saved.' : 'Profile saved.'}
          </FormAlert>
        ) : null}
        <Button type="submit" disabled={pending} className="h-11 w-full rounded-full">
          {pending ? 'Saving…' : 'Save'}
          <Check className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </fetcher.Form>
  )
}
