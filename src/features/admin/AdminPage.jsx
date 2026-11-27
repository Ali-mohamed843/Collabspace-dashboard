import { useLoaderData, useSearchParams } from 'react-router'
import { PageHeader, Tabs } from '@/components/ui'
import { AiSettingsPanel } from '@/features/admin/components/AiSettingsPanel'
import { AuditLogPanel } from '@/features/admin/components/AuditLogPanel'
import { UsersPanel } from '@/features/admin/components/UsersPanel'
import { getAdminTabs, getRoleOptions, getStatusOptions } from '@/features/admin/admin-selectors'

export function AdminPage() {
  const data = useLoaderData()
  const [, setSearchParams] = useSearchParams()
  const { filters } = data

  const setParam = (key, value) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(key, value)
        else next.delete(key)
        if (key !== 'page') next.delete('page')
        return next
      },
      { replace: key === 'search' },
    )

  return (
    <>
      <PageHeader title="Admin" description="Manage people, AI behaviour and the security log." />
      <div className="mb-5">
        <Tabs
          label="Admin sections"
          items={getAdminTabs()}
          value={filters.tab}
          onChange={(tab) => setSearchParams({ tab })}
        />
      </div>
      <div role="tabpanel">
        {filters.tab === 'users' ? (
          <UsersPanel
            users={data.users}
            filters={filters}
            currentUserId={data.currentUserId}
            canEdit={data.isAdmin}
            onFilter={setParam}
            options={{
              role: getRoleOptions(),
              status: getStatusOptions(),
              roleFilter: getRoleOptions('All roles'),
              statusFilter: getStatusOptions('All statuses'),
            }}
          />
        ) : null}
        {filters.tab === 'ai' ? (
          <AiSettingsPanel settings={data.settings} canEdit={data.isAdmin} />
        ) : null}
        {filters.tab === 'audit' ? (
          <AuditLogPanel audit={data.audit} search={filters.search} onFilter={setParam} />
        ) : null}
      </div>
    </>
  )
}
