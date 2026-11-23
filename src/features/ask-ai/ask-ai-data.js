export const SUGGESTIONS = [
  'Which tasks are overdue?',
  'Summarize the Alpha project',
  'What meetings do I have this week?',
]

export const SAMPLE_CONVERSATION = [
  {
    id: 'ai-1',
    role: 'user',
    text: 'Hello! Can you summarize where the Alpha project stands?',
    sentAt: '2025-12-10T16:40:00',
  },
  {
    id: 'ai-2',
    role: 'assistant',
    text: 'Alpha is 44% complete: 4 of 9 tasks are done. The onboarding wizard and design token update are in progress, and "Sprint planning notes" is overdue since Dec 8. The next milestone is the stakeholder demo on Monday.',
    sentAt: '2025-12-10T16:40:20',
  },
  {
    id: 'ai-3',
    role: 'user',
    text: 'Great. Can you turn that into a short status report I can share?',
    sentAt: '2025-12-10T16:42:00',
  },
  {
    id: 'ai-4',
    role: 'assistant',
    text: 'Here is a one-page status report for Alpha with progress, risks and next steps.',
    sentAt: '2025-12-10T16:42:30',
    attachment: { name: 'Alpha_Status_Report.pdf', description: 'Generated report · 1 page' },
  },
]
