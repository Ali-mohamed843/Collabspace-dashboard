import { useSearchParams } from 'react-router'
import { Tabs } from '@/components/ui'
import { FilesTab } from '@/features/profile/components/FilesTab'
import { OverviewTab } from '@/features/profile/components/OverviewTab'
import { ProfileHeader } from '@/features/profile/components/ProfileHeader'
import { SettingsTab } from '@/features/profile/components/SettingsTab'
import { TasksTab } from '@/features/profile/components/TasksTab'
import {
  getProfileFiles,
  getProfileHeader,
  getProfileOverview,
  getProfileSettings,
  getProfileTabs,
  getProfileTaskLists,
  resolveProfileTab,
} from '@/features/profile/profile-selectors'

const TAB_PANELS = {
  overview: () => <OverviewTab overview={getProfileOverview()} />,
  tasks: () => <TasksTab lists={getProfileTaskLists()} />,
  files: () => <FilesTab files={getProfileFiles()} />,
  settings: () => <SettingsTab settings={getProfileSettings()} />,
}

export function ProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = resolveProfileTab(searchParams.get('tab'))

  return (
    <>
      <ProfileHeader header={getProfileHeader()} />
      <div className="mb-5">
        <Tabs
          label="Profile sections"
          items={getProfileTabs()}
          value={tab}
          onChange={(value) => setSearchParams({ tab: value }, { replace: true })}
        />
      </div>
      <div role="tabpanel">{TAB_PANELS[tab]()}</div>
    </>
  )
}
