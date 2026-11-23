import { Card } from '@/components/ui'

export function AuthCard({ title, subtitle, footer, children }) {
  return (
    <Card as="div" className="w-full max-w-md px-6 py-8 sm:px-8">
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
      </header>
      {children}
      <p className="mt-6 text-center text-sm text-gray-500">{footer}</p>
    </Card>
  )
}
