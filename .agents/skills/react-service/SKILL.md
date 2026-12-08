---
name: react-service
description: Use when a component/page needs data from the backend or Supabase — create or extend a typed service module in services/, using authFetch, shared types, and centralized validation. Never fetch inline in a component.
---

# Create or extend a service module

Read `AGENTS.md` at the repo root first. `services/` is the only layer
that talks to the backend or Supabase. Components and pages import service
functions — never `fetch`, never `supabase.from(...)`, never hand-built
auth headers.

## Steps

1. **Check for an existing service first.** If the domain already has a
   `services/<domain>.service.ts`, add the function there — don't create a
   parallel file or inline the call in a component.
2. For a new domain, create `services/<domain>.service.ts` following
   `resources/service.example.ts`: a module of exported, typed async
   functions (this codebase uses function modules, not classes — see
   `services/users.service.ts`).
3. **Every backend call goes through `authFetch`** from `services/auth.ts`.
   It attaches the Supabase access token, handles 401 (sign-out +
   redirect), and parses/throws API errors uniformly. Pass a typed
   generic: `authFetch<User[]>('/users/all')`.
4. Types come from `src/types/<domain>.type.ts` — create/extend the type
   file rather than declaring response shapes inline. The type must match
   the backend DTO field-for-field (camelCase).
5. Outbound payload validation/normalization (trimming, format checks)
   lives in `services/validate.service.ts` — reuse the existing helpers
   (`validateEmail`, `validatePayload`) before adding new ones.
6. Errors: throw `Error` (or the domain error class from `src/types/`,
   e.g. `RegisterError`) with a user-presentable message — the calling
   page decides how to surface it (usually `toast.error`). Services never
   render UI, never call `toast` themselves, and never log tokens or
   session objects.
7. For non-GET requests set the body and headers explicitly:

   ```ts
   return authFetch<InviteResponse>('/users/invite', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(payload),
   });
   ```

8. **Tests are part of the task** — add `services/<domain>.service.test.ts`
   mocking `authFetch` (or `supabase` for auth flows) per the
   `react-testing` skill: assert the right path/method/body is used and
   that API errors propagate.

## What NOT to do

- No raw `fetch` to the backend anywhere outside `services/auth.ts`.
- No duplicated service functions — if two components need the same call,
  they import the same function.
- No `any` in signatures; no untyped `authFetch` calls.
- No business/UI logic in services (no toasts, no navigation except the
  401 handling already centralized in `authFetch`).
- No secrets or non-`VITE_` env access — the anon key and backend URL are
  the only client-side config.
