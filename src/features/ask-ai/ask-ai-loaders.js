import { listProjects } from '@/api/projects-api'
import { toProjectScopeOptions } from '@/features/ask-ai/ask-ai-selectors'

export async function askAiLoader() {
  return { scopes: toProjectScopeOptions(await listProjects({ perPage: 100 }).catch(() => null)) }
}
