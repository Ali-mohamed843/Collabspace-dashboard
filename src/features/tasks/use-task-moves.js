import { useFetchers, useSubmit } from 'react-router'
import { ROUTES } from '@/app/routes'
import { statusKeyOfApiValue } from '@/features/tasks/tasks-selectors'

const MOVE_PREFIX = 'move-task-'

export function useTaskMoves() {
  const submit = useSubmit()
  const fetchers = useFetchers()

  const moves = new Map(
    fetchers
      .filter((fetcher) => fetcher.key.startsWith(MOVE_PREFIX) && fetcher.formData)
      .map((fetcher) => [
        Number(fetcher.formData.get('taskId')),
        statusKeyOfApiValue(fetcher.formData.get('status')),
      ]),
  )

  const failed = fetchers.some(
    (fetcher) =>
      fetcher.key.startsWith(MOVE_PREFIX) && fetcher.state === 'idle' && fetcher.data?.ok === false,
  )

  const moveTask = (taskId, status) =>
    submit(
      { intent: 'status', taskId: String(taskId), status },
      {
        method: 'post',
        action: ROUTES.tasks,
        navigate: false,
        fetcherKey: `${MOVE_PREFIX}${taskId}`,
      },
    )

  return { moves, moveTask, failed }
}
