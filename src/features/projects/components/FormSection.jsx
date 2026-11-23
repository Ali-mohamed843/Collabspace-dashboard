export function FormSection({ title, children }) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-xs font-semibold tracking-wide text-gray-400 uppercase">{title}</h3>
      {children}
    </section>
  )
}
