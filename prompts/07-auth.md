# 07 — Sign in and Sign up (UI only)

Status: done

## Goal
The Sign In and Sign Up pages from the Figma "Sing in/ Up" section, with full form validation. Submitting a valid form goes to the Dashboard. There is no session, no protected pages and no sign-out (the user chose "UI only").

## What Figma shows
Both pages: a light page with "Collabspace" top-left, an "English" language picker top-right, and a centred white card.
- **Sign In** — "Welcome back, you've been missed!", Sign With Google, OR divider, Email (mail icon), Password (lock icon), Remember Me checkbox, "Forget Password?" link, Log in button, "Don't have an account yet? Sign Up".
- **Sign Up** — "Connect with every application.", Sign With Google, OR divider, Full Name (user icon), Email, Password, Remember Me, Sign up button, "Already have an account? Sign In".

## Decisions
- Routes `/sign-in` and `/sign-up`, lazy-loaded, outside the app shell: they use a new `AuthLayout` with no top nav, as in Figma.
- Validation is pure functions in `src/features/auth/auth-validation.js`: required fields, email format, password at least 8 characters, full name at least 2 characters. Errors show after a field is left or on submit, with `aria-invalid` and `aria-describedby` so screen readers read them. The first invalid field gets focus on submit.
- A valid submit navigates to the Dashboard (`replace`, so Back doesn't return to the form). Nothing is stored.
- "Sign With Google", "Forget Password?" and the language picker can't work without a backend. They are shown but disabled with a "coming soon" label, the same as Ask AI and Add Project. The picker shows English only.
- The password field has a show/hide button (not in Figma, a small usability addition). It can be dropped if you prefer to match Figma exactly.
- "Forget Password?" is corrected to "Forgot password?" in the copy.
- New shared primitives, since every form will need them: `TextField` (label, leading icon, error) and `Checkbox` in `src/components/ui/`. Auth-only pieces (`AuthCard`, `GoogleButton`, `OrDivider`, `PasswordField`) stay in `src/features/auth/components/`.
- `auth` is added to the feature list in `eslint.config.js`, so the import-boundary rules cover it.
- The pages are reachable by URL and link to each other. Nothing in the app links to them yet, because there is no sign-out (UI only).

## Steps
1. `src/components/ui/TextField.jsx`, `Checkbox.jsx`; export from `ui/index.js`.
2. `src/app/AuthLayout.jsx`; `src/app/routes.js` (`signIn`, `signUp`); `src/app/router.jsx` (auth routes beside the app shell, added to `PAGES`).
3. `src/features/auth/auth-validation.js`, `use-auth-form.js` (values, touched, errors, submit).
4. `src/features/auth/components/` — `AuthCard.jsx`, `GoogleButton.jsx`, `OrDivider.jsx`, `PasswordField.jsx`.
5. `src/features/auth/SignInPage.jsx`, `SignUpPage.jsx`.
6. `eslint.config.js` — add `auth`.

## Verification
- `npm run check` passes.
- Empty submit shows every error and focuses the first field; a bad email and a short password show their messages; fixing a field clears its error; valid submit lands on `/`; the links switch between the two pages; disabled buttons can't be clicked.
- 1440 px matches the Figma layout; 375 px has no overflow; keyboard-only use works (Tab order, Enter submits); no console errors.

## AGENTS.md updates
- Auth pages are UI only: no session or guard. Forms use `TextField`/`Checkbox` and validation stays in pure functions.

## Result
Shipped as planned. Details:
- Validation lives in `auth-validation.js` (rule maps `SIGN_IN_RULES`, `SIGN_UP_RULES`). Sign In only requires a password; the 8-character minimum applies to Sign Up. `use-auth-form.js` holds values, touched fields and submit state, and focuses the first invalid field through `form.elements`, so no refs are needed.
- `Select` gained `disabled` and an optional `onChange` for the language picker.
- The Google logo is `public/icons/google.svg` (brand colours stay out of component code). The button reads "Sign in with Google" / "Sign up with Google".
- `AuthFooterLink` was added for the "Don't have an account yet? Sign Up" lines.

Verified: `npm run check` passes. In the browser: empty submit shows every error, sets `aria-invalid`/`aria-describedby` and focuses the first field; bad email, short name and short password show their messages; fixing a field clears its error; show/hide password toggles with `aria-pressed`; Google, Forgot password and language are disabled; valid submit lands on `/`, and Back skips the form; the Sign In ↔ Sign Up links work; 1440 px matches Figma; 375 px has no overflow; no console errors.

Bundle: Sign In 1.1 kB gzip, Sign Up 1.0 kB.

Not linked from the app shell, since there is no sign-out (UI only); reach them at `/sign-in` and `/sign-up`.
