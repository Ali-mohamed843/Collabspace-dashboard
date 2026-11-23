# 11 — Ask AI (visual only)

Status: done

## Goal
The Figma "Ask AI" screens, shown as a visual preview with no real answers, per your choice.

## What Figma shows
- **Ask AI** — "Collabspace AI" title, a "Hi There 👋 Start chatting with Collabspace" welcome, and a message box with a send button.
- **Ask AI / chat** — your questions on the right, AI answers on the left with copy and like/dislike actions, a "Generated file" card with a link, and the message box at the bottom.

## Decisions
- Route `/ask-ai`. The Dashboard "Ask AI" card gets an "Open" link to it; it is not added to the top nav, because Figma's nav has no Ask AI item.
- The page shows the sample conversation from Figma (welcome header above it), with messages from `src/features/ask-ai/ask-ai-data.js`.
- The message box, send button, copy and like/dislike actions are disabled with a "coming soon" label, the same as the Dashboard card. The generated-file card is shown but its link is disabled.
- The chat layout reuses the `h-chat` height and the `flex-col-reverse` scroller from Chats. The message bubble styles are shared with Chats by moving `MessageBubble` to `src/components/ui/` (now used by two features).

## Steps
1. `src/components/ui/MessageBubble.jsx` (moved from chats); update Chats imports.
2. `src/features/ask-ai/` — `ask-ai-data.js`, `ask-ai-selectors.js`, `AskAiPage.jsx`, `components/` (`AiWelcome`, `AiMessage`, `GeneratedFileCard`, `AiComposer`).
3. Dashboard `AskAiCard` links to `/ask-ai`.
4. Routes, router, `eslint.config.js` (add `ask-ai`).

## Verification
- `npm run check` passes.
- Dashboard card opens the page; the conversation matches Figma; all inputs and actions are disabled; Chats still works after the bubble move; 1440 px and 375 px with no overflow; no console errors.

## Result
Shipped as planned. `MessageBubble` moved to `src/components/ui/` with a `children` slot used for the generated-file card and answer actions; Chats was re-tested after the move (sending still works). The Dashboard Ask AI card has an "Open" link.

Verified: `npm run check` passes; 4 sample messages (2 from Collabspace AI), the generated-file card, and every input, suggestion and action are disabled; the thread stays pinned to the newest message; 375 px with no overflow; no console errors. Bundle: 2.2 kB gzip.

Also fixed while testing all four phases: with six nav tabs the active tab could sit off-screen on phones, so the tabs now wrap to two rows below `md`.
