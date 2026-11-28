import { Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { ConfirmAction, IconButton } from '@/components/ui'

export function ProjectRowActions({ project, canDelete, onEdit }) {
  return (
    <div className="flex justify-end">
      <IconButton label={`Edit ${project.name}`} icon={Pencil} onClick={() => onEdit(project)} />
      {canDelete ? (
        <ConfirmAction
          label={`Delete ${project.name}`}
          title="Delete project?"
          description={`"${project.name}" and all its tasks, meetings, messages and files will be deleted. This can't be undone.`}
          action={ROUTES.projects}
          fields={{ intent: 'delete', projectId: project.id }}
        />
      ) : null}
    </div>
  )
}
