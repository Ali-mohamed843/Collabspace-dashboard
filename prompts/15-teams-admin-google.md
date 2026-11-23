# 15 — Teams, Admin and Google sign-in

Status: done

## Goal
Use the rest of the collection: team management, the admin screens (users, AI settings, audit log), and a working Google sign-in.

## Decisions
- Google: the backend's redirect URL points at `127.0.0.1:8000` and its callback expects a *Google* access token, so the app gets that token itself (Google's browser token flow, no library) and posts it to `/auth/social/google/callback`. A random `state` blocks forged callbacks; the token is removed from the address bar before anything renders. Disabled until `VITE_GOOGLE_CLIENT_ID` is set.
- Teams: list + detail; managers create, edit, add members with a role, change roles, remove members; only Administrators delete teams.
- Admin: visible to managers because the server allows PMs to read users, AI settings and audit logs; changes are admin-only in the UI.

## Result
Shipped. Verified live as the PM: Teams list (10), team detail (members, role selects), add-members picker (89 people, 19 roles, one scroll area); Admin users list (96, paging, role filter), AI settings (11 typed fields, read-only for PMs), audit log (2,826 entries, paging). Mocked so no real data changed: team edit, add members, role change, remove member, create team (redirects to the new team). Google: forged `state` rejected, cancel message shown, token removed from the URL, the Google token is posted as `{ token }` and the flow continues to `next` (backend reply mocked). `npm run check` passes; security scan has no real leads; all new pages fit 375 px with no console errors.

Not verified: admin-only writes (create/edit/delete user, save AI settings) and team delete in the browser, because no Administrator session was available; a real Google login (needs a Client ID).
