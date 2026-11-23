const message = (id, authorId, sentAt, text) => ({ id, authorId, sentAt, text })

export const CHATS = [
  {
    id: 'c-ramzy',
    kind: 'direct',
    userId: 'u-ramzy-khaled',
    unread: 2,
    messages: [
      message(
        'c1-1',
        'u-ramzy-khaled',
        '2025-12-10T16:58:00',
        'Did you check the new onboarding wizard build?',
      ),
      message(
        'c1-2',
        'u-mohamed-salah',
        '2025-12-10T17:05:00',
        'Yes, the flow feels much faster. Is step three final?',
      ),
      message(
        'c1-3',
        'u-ramzy-khaled',
        '2025-12-10T17:20:00',
        'Not yet, waiting on the copy from Gaia.',
      ),
      message(
        'c1-4',
        'u-ramzy-khaled',
        '2025-12-10T17:22:00',
        "I don't know and expect it before Friday though.",
      ),
    ],
  },
  {
    id: 'c-sohaib',
    kind: 'direct',
    userId: 'u-sohaib-rady',
    unread: 0,
    messages: [
      message(
        'c2-1',
        'u-mohamed-salah',
        '2025-12-10T13:10:00',
        'The rate limit task is still open, any blockers?',
      ),
      message(
        'c2-2',
        'u-sohaib-rady',
        '2025-12-10T13:40:00',
        'Please call me later for the details, I am in a review now.',
      ),
    ],
  },
  {
    id: 'c-mohamed-ahmed',
    kind: 'direct',
    userId: 'u-mohamed-ahmed',
    unread: 1,
    messages: [
      message(
        'c3-1',
        'u-mohamed-salah',
        '2025-12-09T11:00:00',
        'Can we move the design review to Wednesday?',
      ),
      message(
        'c3-2',
        'u-mohamed-ahmed',
        '2025-12-09T19:22:00',
        'Yes, we can do this and also include the token updates.',
      ),
    ],
  },
  {
    id: 'c-alpha',
    kind: 'project',
    projectId: 'p-alpha',
    unread: 5,
    messages: [
      message(
        'c4-1',
        'u-mohamed-ahmed',
        '2025-12-10T09:15:00',
        'New dashboard layout board is uploaded.',
      ),
      message(
        'c4-2',
        'u-ramzy-khaled',
        '2025-12-10T09:32:00',
        'Looks great, I will start on the cards today.',
      ),
      message(
        'c4-3',
        'u-sohaib-rady',
        '2025-12-10T10:05:00',
        'API for status updates is ready on staging.',
      ),
      message('c4-4', 'u-mohamed-salah', '2025-12-10T10:12:00', 'Thanks team, demo is on Monday.'),
    ],
  },
  {
    id: 'c-septioo',
    kind: 'project',
    projectId: 'p-septioo',
    unread: 0,
    messages: [
      message('c5-1', 'u-anas-mohamed', '2025-12-08T15:00:00', 'Sales data merge is 30% done.'),
      message(
        'c5-2',
        'u-ali-mohamed',
        '2025-12-08T15:20:00',
        'Role-based access is in review, please test with your account.',
      ),
    ],
  },
  {
    id: 'c-nova',
    kind: 'project',
    projectId: 'p-nova',
    unread: 0,
    messages: [
      message(
        'c6-1',
        'u-adham-mohamed',
        '2025-12-07T12:45:00',
        'Offline mode works on Android, iOS next.',
      ),
    ],
  },
]
