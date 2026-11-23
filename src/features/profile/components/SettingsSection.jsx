export function SettingsSection({ title, description, children }) {
  return (
    <div className="grid gap-4 border-b border-gray-100 py-6 first:pt-0 lg:grid-cols-3">
      <div>
        <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">{children}</div>
    </div>
  )
}
