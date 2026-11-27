import { Avatar, Badge, Card, LiveSearchInput, Pagination } from '@/components/ui'

export function AuditLogPanel({ audit, search, onFilter }) {
  return (
    <div className="flex flex-col gap-4">
      <LiveSearchInput
        label="Search the audit log"
        value={search}
        onSearch={(value) => onFilter('search', value)}
        className="w-full sm:w-72"
      />
      <Card padded={false} className="overflow-hidden">
        {audit.rows.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">
            {search ? `No entries match "${search}".` : 'No audit entries yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-3xl text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  {['When', 'User', 'Category', 'What happened', 'IP address'].map((column) => (
                    <th key={column} scope="col" className="px-5 py-3 font-medium">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {audit.rows.map((row) => (
                  <tr key={row.id}>
                    <td className="px-5 py-3 whitespace-nowrap text-gray-600">
                      <time dateTime={row.at} title={row.at}>
                        {row.when}
                      </time>
                    </td>
                    <td className="px-5 py-3">
                      {row.user ? (
                        <span className="flex items-center gap-2">
                          <Avatar user={row.user} size="xs" />
                          <span className="truncate text-gray-900">{row.user.name}</span>
                        </span>
                      ) : (
                        <span className="text-gray-400">System</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <Badge>{row.category}</Badge>
                    </td>
                    <td className="px-5 py-3 text-gray-700">
                      <span className="block">{row.description}</span>
                      <span className="block text-xs text-gray-400">{row.action}</span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-gray-500">{row.ip ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination
          label="Audit log pages"
          page={audit.pagination.page}
          lastPage={audit.pagination.lastPage}
          total={audit.pagination.total}
          onChange={(page) => onFilter('page', String(page))}
        />
      </Card>
    </div>
  )
}
