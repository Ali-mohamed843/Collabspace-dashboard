import { pageItems } from '@/api/mappers'

const ASSISTANT = { id: 'collabspace-ai', name: 'Collabspace AI', tone: 'purple' }
const MAX_QUESTION_LENGTH = 2000

const SUGGESTIONS = [
  'Which tasks are overdue?',
  'Give me a summary of our workspace progress',
  'What meetings do I have this week?',
]

export const getAssistant = () => ASSISTANT

export const getSuggestions = () => SUGGESTIONS

export const getMaxQuestionLength = () => MAX_QUESTION_LENGTH

export const toProjectScopeOptions = (payload) => [
  { value: '', label: 'Whole workspace' },
  ...pageItems(payload).map((project) => ({ value: String(project.id), label: project.name })),
]

export const toAnswer = (data) => ({
  text: data?.answer ?? '',
  suggestions: (data?.suggested_actions ?? []).filter((item) => typeof item === 'string'),
})

const BOLD = /\*\*(.+?)\*\*/g
const BULLET = /^\s*[-*•]\s+/

const toSegments = (line) => {
  const segments = []
  let last = 0
  for (const match of line.matchAll(BOLD)) {
    if (match.index > last) segments.push({ text: line.slice(last, match.index), bold: false })
    segments.push({ text: match[1], bold: true })
    last = match.index + match[0].length
  }
  if (last < line.length) segments.push({ text: line.slice(last), bold: false })
  return segments
}

export const toRichBlocks = (text) =>
  String(text ?? '')
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line) => line.trim() !== '')
    .map((line) => ({
      bullet: BULLET.test(line),
      segments: toSegments(line.replace(BULLET, '').replaceAll('#', '').trim()),
    }))
