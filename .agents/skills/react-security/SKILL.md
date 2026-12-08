---
name: react-security
description: Use when writing or reviewing any frontend change that renders user/server data, handles auth/session, touches URLs or navigation, or reads configuration — the security checklist for this React app.
---

# Frontend security checklist

Read `AGENTS.md` at the repo root first. Client-side security is about not
creating XSS sinks, not leaking secrets/tokens, and not mistaking UX
guards for authorization. The backend is the real security boundary — but
the frontend must not hand attackers the keys.

## Rendering (XSS)

- **Stay inside React's escaping.** No `dangerouslySetInnerHTML` — if a
  feature seems to need rendered HTML, stop and flag it; don't sanitize
  ad hoc.
- No `eval`, `new Function`, or string-built code/DOM.
- **User- or server-provided URLs are hostile until proven otherwise.**
  Before putting any dynamic value in `href`/`src`/`window.open`, validate
  the scheme is `http(s):` — a `javascript:` URL in an anchor is an XSS
  sink React will not save you from. See
  `resources/security-patterns.md` for the helper pattern.
- Render server error messages as plain text (`{message}` in JSX is fine);
  never interpolate them into HTML strings, attributes, or CSS.

## Auth, session, tokens

- Session comes from `supabase.auth` (PKCE flow configured in
  `src/lib/supabaseClient.ts`) — never store, copy, or cache tokens in
  `localStorage`/`sessionStorage`/cookies yourself; the Supabase client
  owns persistence.
- Every backend call attaches the token via `authFetch`
  (`services/auth.ts`) — never build an `Authorization` header by hand.
  `authFetch` also centralizes the 401 → sign-out + redirect flow; don't
  reimplement it per call site.
- **Never log tokens, session objects, or user PII** — not in
  `console.log`, not in error messages, not in toasts.
- On auth errors, show a generic user-facing message; don't echo raw
  provider errors that may reveal account existence or internals.

## Route guards are UX, not authorization

- Protected routes follow `App.tsx`'s pattern: session check +
  `<Navigate>` fallback. Role-based hiding of buttons/sections is
  presentation only — the backend's `AuthGuard`/`@Roles` is the actual
  enforcement. Never ship a feature whose only protection is a hidden
  UI element, and never trust role values from the client for anything
  the backend doesn't re-check.

## Configuration and secrets

- Only `VITE_`-prefixed variables are readable in the client, and
  **everything `VITE_`-prefixed ships to every visitor** — treat the
  bundle as public. The Supabase anon key and backend URL are the only
  intended client config; anything more sensitive belongs in the backend.
- No hardcoded keys, URLs to internal systems, or credentials anywhere in
  `src/` or `services/` — including test files and comments.

## Input handling

- Trim/normalize and validate user input with
  `services/validate.service.ts` before sending it to the backend (the
  backend re-validates — client validation is UX plus defense in depth,
  not a substitute).
- File inputs: constrain `accept`, check size client-side, and let the
  backend do real content validation.

## Dependencies

- Don't add new dependencies for security-adjacent tasks (sanitizers,
  crypto, JWT parsing) without explicit approval — most needs are already
  covered by Supabase, the browser, or the backend.

## Review checklist for any diff

1. Any new `dangerouslySetInnerHTML`, `eval`, dynamic `href`/`src`? → fix.
2. Any token/session/PII in logs, toasts, or error strings? → remove.
3. Any raw `fetch` to the backend or hand-built auth header? → route
   through `authFetch`.
4. Any new `VITE_` variable? → confirm it's genuinely public.
5. Any client-only "authorization"? → confirm the backend enforces it too.
