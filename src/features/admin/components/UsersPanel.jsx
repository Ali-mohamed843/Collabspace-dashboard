import { useState } from 'react'
import { Form } from 'react-router'
import { Pencil, Plus } from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfirmAction,
  IconButton,
  Pagination,
  SearchInput,
  Select,
} from '@/components/ui'
import { UserFormDialog } from '@/features/admin/components/UserFormDialog'
import { formatFullDate } from '@/lib/format'

const CLOSED = { open: false, user: null }

export function UsersPanel({ users, filters, currentUserId, canEdit, options, onFilter }) {
  const [dialog, setDialog] = useState(CLOSED)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Form
          role="search"
          className="w-full sm:w-64"
          onSubmit={(event) => {
            event.preventDefault()
            onFilter('search', new FormData(event.currentTarget).get('search'))
          }}
        >
          <SearchInput
            key={filters.search}
            label="Search users (press Enter)"
            name="search"
            defaultValue={filters.search}
          />
        </Form>
        <Select
          label="Role"
          options={options.roleFilter}
          value={filters.role}
          onChange={(value) => onFilter('role', value)}
        />
        <Select
          label="Status"
          options={options.statusFilter}
          value={filters.status}
          onChange={(value) => onFilter('status', value)}
        />
        {canEdit ? (
          <Button className="sm:ml-auto" onClick={() => setDialog({ open: true, user: null })}>
            <Plus className="size-4" aria-hidden="true" />
            New user
          </Button>
        ) : null}
      </div>
      <Card padded={false} className="overflow-hidden">
        {users.rows.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">No users match these filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-3xl text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  {['User', 'Role', 'Status', 'Job title', 'Joined'].map((column) => (
                    <th key={column} scope="col" className="px-5 py-3 font-medium">
                      {column}
                    </th>
                  ))}
                  {canEdit ? (
                    <th scope="col" className="px-5 py-3">
                      <span className="sr-only">Actions</span>
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.rows.map((user) => (
                  <tr key={user.id}>
                    <th scope="row" className="px-5 py-3 font-normal">
                      <span className="flex items-center gap-3">
                        <Avatar user={user} />
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-gray-900">
                            {user.name}
                            {user.id === currentUserId ? ' (you)' : ''}
                          </span>
                          <span className="block truncate text-xs text-gray-500">{user.email}</span>
                        </span>
                      </span>
                    </th>
                    <td className="px-5 py-3">
                      <Badge tone={user.roleTone}>{user.role}</Badge>
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={user.status === 'active' ? 'success' : 'neutral'}>
                        {user.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{user.jobTitle || '—'}</td>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-600">
                      {user.createdAt ? formatFullDate(user.createdAt) : '—'}
                    </td>
                    {canEdit ? (
                      <td className="px-3 py-3">
                        <span className="flex justify-end">
                          <IconButton
                            label={`Edit ${user.name}`}
                            icon={Pencil}
                            onClick={() => setDialog({ open: true, user })}
                          />
                          {user.id === currentUserId ? null : (
                            <ConfirmAction
                              label={`Delete ${user.name}`}
                              title="Delete user?"
                              description={`${user.name} (${user.email}) will lose access to the workspace. This can't be undone.`}
                              fields={{ intent: 'delete-user', userId: user.id }}
                            />
                          )}
                        </span>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination
          label="User pages"
          page={users.pagination.page}
          lastPage={users.pagination.lastPage}
          total={users.pagination.total}
          onChange={(page) => onFilter('page', String(page))}
        />
      </Card>
      {canEdit ? (
        <UserFormDialog
          key={dialog.user?.id ?? (dialog.open ? 'new' : 'closed')}
          open={dialog.open}
          onClose={() => setDialog(CLOSED)}
          user={dialog.user}
          roleOptions={options.role}
          statusOptions={options.status}
        />
      ) : null}
    </div>
  )
}
