# 05 — Chats

Status: done

## Goal
The Chats screens from Figma: a conversation list with search, a "Select Chat" empty state, a message thread, and a composer that sends messages.

## Decisions
- The open chat lives in the URL: `/chats/:chatId`. The back button, reloads and shared links all work, and the list highlights the open chat.
- Chats are only used by this feature, so their data is in `src/features/chats/chats-data.js`. People come from `src/data/users.js`, projects from `src/data/projects.js`.
- Two kinds of chat: direct (one person) and project (a project's group chat). The list has All / Direct / Projects tabs plus search over names and the last message.
- Sending adds the message to local state through `use-chat-messages.js`, keyed by chat id, so a chat keeps its sent messages while you switch between chats. The list preview and order update from the newest message. Nothing persists after a reload because the data is static.
- The thread sticks to the newest message with a `flex-col-reverse` scroller instead of a scroll effect, so there is no JavaScript scroll handling.
- Layout: two panes from `lg` up. Below `lg` you see one pane at a time — the list at `/chats`, the thread at `/chats/:id` with a back link.
- The chat panel's height comes from a `h-chat` utility in `index.css`, which fits the space under the header at each breakpoint.
- Lists render in full. Message counts are small; the AGENTS.md rule to virtualize past about 200 rows still applies.

## Steps
1. `src/features/chats/chats-data.js`, `chats-selectors.js`, `use-chat-messages.js`.
2. `src/features/chats/components/` — `ChatList.jsx`, `ChatListItem.jsx`, `ChatThread.jsx`, `ChatHeader.jsx`, `MessageBubble.jsx`, `MessageComposer.jsx`, `SelectChatEmpty.jsx`.
3. `src/features/chats/ChatsPage.jsx`.
4. `src/app/router.jsx` and `routes.js` — `/chats/:chatId`.
5. `src/styles/index.css` — `h-chat` utility.

## Verification
- `npm run check` passes.
- `/chats` shows the list and "Select Chat"; clicking a chat opens it and updates the URL; search and tabs filter; sending a message shows it at the bottom, clears the input and updates the list preview; empty or whitespace messages can't be sent; Enter sends.
- `/chats/unknown` shows a not-found state. At 375 px one pane shows at a time with a working back link. No console errors.

## AGENTS.md updates
- Open chat in the URL; sent messages are local state in `use-chat-messages.js`.

## Result
Shipped as planned, with these differences:
- One route with an optional segment (`chats/:chatId?`) instead of two routes, so moving between `/chats` and a chat doesn't remount the page and lose sent messages.
- `src/data/calendar.js` gained `NOW` (after every sample message). Sent messages use it instead of the real clock, which had sorted new messages below older sample ones.
- Call, video and attach buttons are disabled ("coming soon"), consistent with Add Project and Ask AI.
- `grid-cols-chat` and `h-chat` utilities in `index.css` instead of arbitrary values; `ThreadPane` split into its own file.
- Fixed in testing: below `lg` the grid needed `grid-cols-1`, otherwise the list sized to its content and was clipped.

Verified: `npm run check` passes. In the browser: list and "Select Chat"; opening a chat updates the URL and highlights it; Direct/Projects tabs and search (names and last message); empty and whitespace messages can't be sent; sending appends at the bottom, clears the input, moves the chat to the top with a "You:" preview, and survives switching chats; `/chats/unknown` shows "Chat not found"; at 375 px one pane at a time with a working back link and no overflow.

Bundle: Chats page 6.0 kB gzip.
