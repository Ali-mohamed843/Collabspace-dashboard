import { BulletList } from '@/features/meetings/components/BulletList'

export function SummarySection({ title, items }) {
  if (items.length === 0) return null
  return (
    <section>
      <h4 className="mb-2 text-sm font-medium text-gray-700">{title}</h4>
      <BulletList items={items} />
    </section>
  )
}
