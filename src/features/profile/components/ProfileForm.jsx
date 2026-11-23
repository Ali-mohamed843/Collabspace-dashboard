import { useRef } from 'react'
import { Briefcase, Mail, Phone, UserRound } from 'lucide-react'
import { Avatar, Button, FormAlert, TextField, Textarea, useSubmitFetcher } from '@/components/ui'
import { SettingsSection } from '@/features/profile/components/SettingsSection'

export function ProfileForm({ settings }) {
  const formRef = useRef(null)
  const { fetcher, pending, formError, fieldErrors } = useSubmitFetcher()
  const remover = useSubmitFetcher()
  const saved = fetcher.state === 'idle' && fetcher.data?.ok

  return (
    <fetcher.Form ref={formRef} method="post" encType="multipart/form-data">
      <input type="hidden" name="intent" value="profile" />
      <SettingsSection title="Photo" description="JPG, PNG or WebP, up to 2 MB.">
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Avatar user={settings.user} size="lg" />
          <label className="text-sm text-gray-600">
            <span className="sr-only">Upload a new photo</span>
            <input
              type="file"
              name="avatar"
              accept="image/jpeg,image/png,image/webp"
              aria-invalid={fieldErrors.avatar ? true : undefined}
              className="text-sm file:mr-3 file:rounded-control file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-brand-700"
            />
          </label>
          {settings.hasAvatar ? (
            <Button
              variant="secondary"
              size="sm"
              disabled={remover.pending}
              onClick={() =>
                remover.fetcher.submit({ intent: 'remove-avatar' }, { method: 'post' })
              }
            >
              {remover.pending ? 'Removing…' : 'Remove photo'}
            </Button>
          ) : null}
          {fieldErrors.avatar ? (
            <p className="w-full text-xs text-danger-700">{fieldErrors.avatar}</p>
          ) : null}
        </div>
      </SettingsSection>
      <SettingsSection title="Personal info" description="Your name and how teammates reach you.">
        <TextField
          label="Full name"
          name="name"
          icon={UserRound}
          required
          defaultValue={settings.name}
          error={fieldErrors.name}
        />
        <TextField
          label="Email address"
          icon={Mail}
          type="email"
          defaultValue={settings.email}
          disabled
          title="Email can't be changed here"
        />
        <TextField
          label="Phone number"
          name="phone"
          icon={Phone}
          type="tel"
          autoComplete="tel"
          defaultValue={settings.phone}
          error={fieldErrors.phone}
        />
      </SettingsSection>
      <SettingsSection title="Experience" description="Your role and background.">
        <TextField
          label="Job title"
          name="job_title"
          icon={Briefcase}
          defaultValue={settings.jobTitle}
          error={fieldErrors.job_title}
        />
        <TextField
          label="Years of experience"
          name="years_of_experience"
          type="number"
          min={0}
          max={60}
          defaultValue={settings.yearsOfExperience}
          error={fieldErrors.years_of_experience}
        />
        <Textarea
          label="About"
          name="about"
          rows={4}
          defaultValue={settings.about}
          error={fieldErrors.about}
          className="sm:col-span-2"
        />
      </SettingsSection>
      <div className="flex flex-col items-end gap-3 pt-6">
        <FormAlert>{formError ?? remover.formError}</FormAlert>
        {saved ? <FormAlert tone="success">Profile saved.</FormAlert> : null}
        <Button type="submit" disabled={pending}>
          {pending ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </fetcher.Form>
  )
}
