import { Card, MemberList } from '@/components/ui'

export function ProjectTeamTab({ members }) {
  return (
    <Card className="max-w-xl">
      <MemberList members={members} />
    </Card>
  )
}
