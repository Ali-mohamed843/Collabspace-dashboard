# 12 — Real auth against the API

Status: done

## Goal
Sign up, sign in, sign out and password reset work against the CollabSpace API (`https://collabspace.huma-volve.com/api/v1`, Laravel Sanctum Bearer tokens). App pages need a session; the top nav shows the signed-in user. Other pages keep their static data until their own phase.

## Decisions
- New `src/api/` layer is the only code that calls the network: `config`, `client` (fetch wrapper, timeout, `ApiError`), `session` (token + cached user), `auth-api` (endpoints), `auth-service` (sign in/up/out flows), `user-mapper`, `error-messages`.
- Token storage follows "Remember me": `localStorage` when checked, `sessionStorage` otherwise, with an in-memory fallback. Clearing wipes both.
- Dev requests go through a Vite proxy (`/api` → `VITE_API_URL`), so no CORS setup is needed locally. Builds call `VITE_API_URL` directly; the backend must allow the site's origin in CORS.
- Route loaders guard the app (`requireUser` on the app layout, id `app`) and send signed-in users away from auth pages. `?next=` is accepted only when it resolves to a same-origin path (no open redirects).
- Forms keep client validation (`useAuthForm`), then submit JSON to route actions (`auth-actions.js`). Server field errors show under the field until it is edited. Users never see raw server errors: 401, 429, network and 5xx get fixed friendly copy.
- Forgot password is one page whose step (email → code → new password) comes from the action result; the email is never put in the URL. Resend waits 60 s. Success returns to sign-in with `?reset=1` and a notice.
- Sign Up sends `password_confirmation` equal to the password (Figma has a single password field with show/hide).
- Google sign-in stays disabled until we know how the backend hands the token back to the frontend after its callback.
- Content-Security-Policy meta tag injected in builds only (dev HMR needs inline scripts).
- ESLint: `@/api/*` only from `src/app/` and feature `*-actions.js` / `*-loaders.js` / `*-selectors.js`.

## Steps
1. `src/api/*`, `.env.example`, `.env` (git-ignored).
2. `src/app/routes.js` (`forgotPassword`, `signOut`, `ROUTE_IDS`, `safeNextPath`), `src/app/session-routes.js`, `src/app/RouteError.jsx`, `src/app/router.jsx`.
3. `src/features/auth/auth-actions.js`, `use-auth-form.js` (server errors), `auth-validation.js` (OTP), `components/FormAlert.jsx`, forgot-password step components, `ForgotPasswordPage.jsx`; update `SignInPage.jsx`, `SignUpPage.jsx`.
4. `src/components/layout/UserMenu.jsx` — real user, Profile and Sign out.
5. `vite.config.js` (proxy, CSP), `eslint.config.js` (api boundary).

## Verification
- `npm run check` passes; security scan and `npm audit` clean.
- Signed out, `/dashboard` → sign-in with `next`; client validation unchanged; server errors show; after sign-in (done by the user) the nav shows the real user; refresh keeps the session per Remember me; Sign out blocks the app again; a bad token returns to sign-in; `?next=//evil.com` is ignored; forgot-password steps and resend cooldown; 375 px no overflow; no console errors.

## AGENTS.md updates
- Replace "Auth is UI only" and "Don't invent API calls" with the API layer rules.

## Result
Shipped as planned, plus: `use-auth-submit.js` (submit + pending + action result), `RouteError.jsx` (error boundary with Try again for the app and auth layouts), and split forgot-password forms (`RequestCodeForm`, `VerifyCodeForm`, `NewPasswordForm`, `ResendCodeButton`). Sign-in shows one generic message for 401 and 422 so it never reveals whether an email exists. If the final reset step fails because the code expired, the page goes back to the code step.

Verified: `npm run check` passes; security scan has no leads; `npm audit` 0 vulnerabilities. In the browser: signed-out `/dashboard` → `/sign-in?next=%2Fdashboard`; `safeNextPath` rejects `//evil.com`, `/\evil.com`, absolute and `javascript:` URLs; the dev proxy reaches the real API (fake token → 401) and a stored bad token is cleared and redirects to sign-in with `next`. With the API mocked in the page: 401/422/429/500/network show friendly copy and never the raw server text; sign-in sends `email, password, remember`, stores the token in sessionStorage (Remember me off) or localStorage (on), returns to `next`, shows the real name and role in the nav; account menu opens/closes with Escape; Sign out calls `/auth/logout` with the Bearer token, clears both storages, blocks the app; signed-in users visiting `/sign-in` go to the dashboard; Sign Up maps 422 errors to Email and Full name and clears them on edit, sends `password_confirmation`; forgot password: email step, code step (email not in the URL, resend disabled for 60 s, client and server code errors), new-password step, then `/sign-in?reset=1` with a notice. 375 px no overflow. Production preview renders under the CSP with no violations.

Not verified: a real sign-in with real credentials (left to the user), Google sign-in (disabled, waiting for backend details), production CORS.
