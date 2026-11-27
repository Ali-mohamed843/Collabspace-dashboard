export function SettingsSection({ title, description, children }) {
  return (
    <div className="grid gap-4 py-3 lg:grid-cols-[15rem_1fr] lg:gap-10">
      <div>
        <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>
      <div className="grid gap-x-5 gap-y-4 rounded-[1.25rem] border border-gray-200 bg-surface p-5 sm:grid-cols-2">
        {children}
      </div>
    </div>
  )
}
