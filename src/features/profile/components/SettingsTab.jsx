import { Briefcase, Mail, Phone, UserRound, Users } from 'lucide-react'
import { Button, Card, Select, TextField } from '@/components/ui'
import { SettingsSection } from '@/features/profile/components/SettingsSection'

export function SettingsTab({ settings }) {
  return (
    <Card>
      <p className="mb-6 rounded-control bg-brand-50 px-4 py-3 text-sm text-brand-700">
        Editing your profile is coming soon.
      </p>
      <form onSubmit={(event) => event.preventDefault()}>
        <fieldset disabled>
          <SettingsSection
            title="Personal info"
            description="Your name and how teammates reach you."
          >
            <TextField label="Full name" icon={UserRound} defaultValue={settings.fullName} />
            <TextField
              label="Email address"
              icon={Mail}
              type="email"
              defaultValue={settings.email}
            />
            <TextField label="Phone number" icon={Phone} type="tel" defaultValue={settings.phone} />
            <div className="flex flex-col gap-1.5">
              <span aria-hidden="true" className="text-xs font-medium text-gray-600">
                Availability status
              </span>
              <Select
                label="Availability status"
                options={settings.availabilityOptions}
                value={settings.availability}
                size="md"
                disabled
              />
            </div>
          </SettingsSection>
          <SettingsSection title="Experience" description="Your role and current team.">
            <TextField label="Job title" icon={Briefcase} defaultValue={settings.jobTitle} />
            <TextField label="Years of experience" defaultValue={settings.yearsOfExperience} />
            <TextField
              label="Current team / project"
              icon={Users}
              defaultValue={settings.currentTeam}
              className="sm:col-span-2"
            />
          </SettingsSection>
          <div className="flex justify-end pt-6">
            <Button type="submit">Save changes</Button>
          </div>
        </fieldset>
      </form>
    </Card>
  )
}
