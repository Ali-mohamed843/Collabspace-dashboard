import { redirect } from 'react-router'
import { optionalText, runAction } from '@/api/action-results'
import { formValues } from '@/api/mappers'
import {
  createTasksFromSummary,
  deleteMeeting,
  generateSummary,
  markAttendance,
  scheduleMeeting,
  updateMeeting,
  updateSummary,
} from '@/api/meetings-api'
import { ROUTES } from '@/app/routes'
import { httpsUrl, maxLength, required, validateForm } from '@/lib/validation'
import { mergeActionItems, splitLines } from '@/features/meetings/meetings-selectors'

const FORM_COPY = { invalid: 'Please fix the highlighted fields.' }
const AI_COPY = {
  invalid: 'Add some notes first so the AI has something to summarize.',
  server: "The AI couldn't summarize this meeting right now. Please try again.",
}

const withSeconds = (time) => (time && time.length === 5 ? `${time}:00` : time)

const LAST_MINUTE_OF_DAY = 23 * 60 + 59
const pad = (value) => String(value).padStart(2, '0')

const endTimeOf = (form) => {
  const duration = Number(form.get('duration'))
  const start = String(form.get('start_time') ?? '')
  const [hours, minutes] = start.split(':').map(Number)
  if (!duration || !Number.isFinite(hours) || !Number.isFinite(minutes)) {
    return form.get('end_time')
  }
  const total = Math.min(hours * 60 + minutes + duration, LAST_MINUTE_OF_DAY)
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

const toMeetingBody = (form) => ({
  project_id: Number(form.get('project_id')),
  title: String(form.get('title') ?? '').trim(),
  description: optionalText(form.get('description')) ?? null,
  meeting_date: form.get('meeting_date'),
  start_time: withSeconds(form.get('start_time')),
  end_time: withSeconds(endTimeOf(form)),
  meeting_link: optionalText(form.get('meeting_link')) ?? null,
  participants: formValues(form, 'participants'),
})

const MEETING_RULES = {
  title: [
    required('Enter a meeting subject.'),
    maxLength(255, 'Keep the subject under 255 characters.'),
  ],
  project_id: [required('Choose a project.')],
  meeting_date: [required('Choose a date.')],
  start_time: [required('Choose a start time.')],
  duration: [required('Choose a duration.')],
  meeting_link: [httpsUrl('Enter a link that starts with https://')],
}

const MEETING_VALIDATION = {
  schedule: MEETING_RULES,
  update: MEETING_RULES,
  'update-summary': { summary: [required('Write a short summary.')] },
}

const MEETING_INTENTS = {
  schedule: (form) =>
    runAction(async () => {
      const meeting = await scheduleMeeting(toMeetingBody(form))
      return { meetingId: meeting?.id ?? null }
    }, FORM_COPY),
  update: (form) =>
    runAction(() => updateMeeting(form.get('meetingId'), toMeetingBody(form)), FORM_COPY),
  delete: (form) => runAction(() => deleteMeeting(form.get('meetingId'))),
  attendance: (form) => {
    const attended = new Set(formValues(form, 'attended'))
    const attendance = formValues(form, 'participant').map((userId) => ({
      user_id: userId,
      attended: attended.has(userId),
      status: attended.has(userId) ? 'attended' : 'absent',
    }))
    return runAction(() => markAttendance(form.get('meetingId'), attendance))
  },
  'generate-summary': (form) =>
    runAction(
      () => generateSummary(form.get('meetingId'), optionalText(form.get('notes'))),
      AI_COPY,
    ),
  'update-summary': (form) =>
    runAction(
      () =>
        updateSummary(form.get('meetingId'), {
          summary: String(form.get('summary') ?? '').trim(),
          decisions_made: splitLines(form.get('decisions_made')),
          action_items: mergeActionItems(
            splitLines(form.get('action_items')),
            form.get('actionItemsSource'),
          ),
          next_steps: splitLines(form.get('next_steps')),
          risks: splitLines(form.get('risks')),
        }),
      FORM_COPY,
    ),
  'create-tasks': (form) =>
    runAction(
      async () => ({
        created: await createTasksFromSummary(form.get('meetingId'), {
          priority: form.get('priority'),
          dueDate: optionalText(form.get('due_date')),
        }),
      }),
      FORM_COPY,
    ),
}

const runIntent = (form) => {
  const rules = MEETING_VALIDATION[form.get('intent')]
  const invalid = rules ? validateForm(form, rules) : null
  if (invalid) return invalid
  const intent = MEETING_INTENTS[form.get('intent')]
  return intent ? intent(form) : { ok: false, formError: 'Unknown action.', fieldErrors: {} }
}

export const meetingsAction = async ({ request }) => runIntent(await request.formData())

export async function meetingDetailAction({ request }) {
  const form = await request.formData()
  const result = await runIntent(form)
  if (form.get('intent') === 'delete' && result.ok) return redirect(ROUTES.meetings)
  return result
}
