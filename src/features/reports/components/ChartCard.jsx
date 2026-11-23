import { Card, CardHeader } from '@/components/ui'

export function ChartCard({ title, description, action, children }) {
  return (
    <Card>
      <CardHeader title={title} action={action} />
      {description ? <p className="-mt-3 mb-3 text-xs text-gray-500">{description}</p> : null}
      {children}
    </Card>
  )
}
