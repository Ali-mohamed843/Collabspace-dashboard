import { Card } from '@/components/ui'
import { PasswordForm } from '@/features/profile/components/PasswordForm'
import { ProfileForm } from '@/features/profile/components/ProfileForm'

export function SettingsTab({ settings }) {
  return (
    <Card>
      <ProfileForm settings={settings} />
      <PasswordForm />
    </Card>
  )
}
