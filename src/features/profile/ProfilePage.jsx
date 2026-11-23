import { useLoaderData, useSearchParams } from 'react-router'
import { Tabs } from '@/components/ui'
import { FilesTab } from '@/features/profile/components/FilesTab'
import { OverviewTab } from '@/features/profile/components/OverviewTab'
import { ProfileHeader } from '@/features/profile/components/ProfileHeader'
import { SettingsTab } from '@/features/profile/components/SettingsTab'
import { TasksTab } from '@/features/profile/components/TasksTab'
import { getProfileTabs, resolveProfileTab } from '@/features/profile/profile-selectors'

export function ProfilePage() {
  const profile = useLoaderData()
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = resolveProfileTab(searchParams.get('tab'))

  const panels = {
    overview: () => <OverviewTab overview={profile.overview} />,
    tasks: () => <TasksTab lists={profile.lists} />,
    files: () => <FilesTab files={profile.files} />,
    settings: () => <SettingsTab settings={profile.settings} />,
  }

  return (
    <>
      <ProfileHeader header={profile.header} />
      <div className="mb-5">
        <Tabs
          label="Profile sections"
          items={getProfileTabs()}
          value={tab}
          onChange={(value) => setSearchParams({ tab: value }, { replace: true })}
        />
      </div>
      <div role="tabpanel">{panels[tab]()}</div>
    </>
  )
}
