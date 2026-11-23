import { useState } from 'react'
import { Form, useLoaderData, useSearchParams } from 'react-router'
import { Plus, UsersRound } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, Card, EmptyState, PageHeader, Pagination, SearchInput } from '@/components/ui'
import { TeamCard } from '@/features/teams/components/TeamCard'
import { TeamFormDialog } from '@/features/teams/components/TeamFormDialog'
import { pluralize } from '@/lib/format'

export function TeamsPage() {
  const { teams, pagination, filters } = useLoaderData()
  const { canManage } = useCurrentUser()
  const [, setSearchParams] = useSearchParams()
  const [creating, setCreating] = useState(false)

  const setParam = (key, value) =>
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      if (key !== 'page') next.delete('page')
      return next
    })

  return (
    <>
      <PageHeader
        title="Teams"
        description={pluralize(pagination.total, 'team')}
        actions={
          canManage ? (
            <Button onClick={() => setCreating(true)}>
              <Plus className="size-4" aria-hidden="true" />
              New team
            </Button>
          ) : null
        }
      />
      <Form
        role="search"
        className="mb-4 w-full sm:w-72"
        onSubmit={(event) => {
          event.preventDefault()
          setParam('search', new FormData(event.currentTarget).get('search'))
        }}
      >
        <SearchInput
          key={filters.search}
          label="Search teams (press Enter)"
          name="search"
          defaultValue={filters.search}
        />
      </Form>
      {teams.length === 0 ? (
        <Card>
          <EmptyState
            icon={UsersRound}
            title="No teams found"
            description={filters.search ? 'Try a different search.' : 'Create the first team.'}
          />
        </Card>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {teams.map((team) => (
            <li key={team.id}>
              <TeamCard team={team} />
            </li>
          ))}
        </ul>
      )}
      <Pagination
        label="Team pages"
        page={pagination.page}
        lastPage={pagination.lastPage}
        total={pagination.total}
        onChange={(page) => setParam('page', String(page))}
      />
      {canManage ? (
        <TeamFormDialog
          key={creating ? 'open' : 'closed'}
          open={creating}
          onClose={() => setCreating(false)}
          action={ROUTES.teams}
        />
      ) : null}
    </>
  )
}
