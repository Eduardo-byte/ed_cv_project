# AGENTS.md — Frontend (React)

This file guides AI agents (and humans) generating or modifying code in this
frontend. Its purpose is to keep new code consistent with what already
exists and hold it to a high engineering bar — clean, secure, tested, and
free of duplication.

## Working in the full workspace

When the workspace (or the folder you were opened in) contains both the
frontend and the backend, you must **read both `AGENTS.md` files — this one
and the backend's — at the start of every new task**, before writing any
code. A task that touches one side usually has a contract on the other side
(service types ↔ DTOs, `authFetch` ↔ guards, rendered fields ↔ mappers),
and you can't respect a contract you haven't read.

### Features are full-stack by default

When the user asks for a feature (e.g. "create a chat in React", "add
comments", "let users favorite items"), that request implies **every layer
the feature needs — not just the UI**. A chat page with no backend domain
and no database table is not a chat. Before writing any code:

1. **Map the feature across all layers.** List what it needs in the
   database (tables, columns, RLS), in the backend (a full domain slice —
   controller, service, repository, mapper, DTO, exception, module +
   tests), and here in the frontend (service module in `services/`, types
   in `src/types/`, pages/components + tests).
2. **Check what already exists.** Look for the table in the backend's
   `../supabase/migrations`, the domain under the backend's `src/`, and the
   service module under `services/` — only build the parts that are
   missing.
3. **Build in dependency order:** migration first (backend
   `supabase-migration` skill) → backend domain (backend
   `nestjs-crud-domain` / `nestjs-new-endpoint` skills) → frontend service
   (`react-service` skill) → UI (`react-component` skill).
4. **Scope down only when told to.** Deliver UI-only when the user
   explicitly limits the scope ("just the UI", "the endpoint already
   exists") or when step 2 shows the backend side already exists. Never
   silently build a page against endpoints that don't exist — if the scope
   is genuinely ambiguous, ask.

A feature is not done until every layer it needs exists, is wired
together, and its tests pass on both sides.

## Golden rule

**Do not change existing behavior, structure, or public contracts unless
explicitly asked to.** When adding a feature, follow the patterns already
used by the existing pages, components, and services. When in doubt, copy
the closest existing example and adapt it — don't invent a new pattern, and
don't refactor code you weren't asked to touch.

## Stack

- React 19 + TypeScript, built with Vite
- React Router 7 (`react-router-dom`) for routing — routes declared in
  `src/App.tsx`
- Supabase JS client for auth/session (`src/lib/supabaseClient.ts`, PKCE
  flow); backend API calls go through `authFetch` in `services/auth.ts`
- Tailwind CSS 4 + shadcn/ui primitives (`src/components/ui/`), `cn()` from
  `src/lib/utils.ts` for class merging, `lucide-react` icons, `sonner`
  toasts, `recharts` for charts
- `oxlint` for linting (`npm run lint`); `tsc -b` runs as part of
  `npm run build`

## Project structure

```
services/                     # data-access layer (framework-agnostic TS)
  auth.ts                     # authFetch + Supabase auth flows
  <domain>.service.ts         # one service module per backend domain
  validate.service.ts         # input validation helpers
src/
  App.tsx                     # route table + session bootstrapping
  pages/<Page>.tsx            # one component per route
  components/<Feature>.tsx    # shared layout/feature components
  components/<area>/*.tsx     # feature-scoped components (dashboard/, settings/)
  components/ui/*.tsx         # shadcn/ui primitives — generated, do not hand-edit
  lib/                        # app-wide singletons + generic utils
  types/<domain>.type.ts      # shared TypeScript types
  assets/                     # static images/icons
```

Layering rules:

- **Pages** own route-level state and data fetching (via services); they
  compose feature components.
- **Components** are presentational or feature-scoped; they receive data
  and callbacks via typed props and never call `fetch` or Supabase
  directly.
- **Services** (`services/`) are the only layer that talks to the backend
  or Supabase. One module per domain (`users.service.ts`,
  `notification.service.ts`), exporting typed async functions. Every
  backend call goes through `authFetch` — never a raw `fetch` with a
  hand-built `Authorization` header.
- **Types** live in `src/types/` and are shared between services and
  components — never redeclare a domain shape inline in a component.
- **`src/lib/`** holds app-wide singletons (`supabaseClient`) and generic,
  domain-free utilities (`utils.ts`). Domain logic never goes here.

## No duplication — the rule of three, applied at two

Before writing any helper, validation, formatting, or fetch logic, search
the codebase for an existing implementation (`services/`, `src/lib/`,
`src/components/ui/`). If it exists, import it. If you need logic that a
second call site will also need:

- **Data access / backend calls** → a function in the domain's
  `services/<domain>.service.ts` (create the file if the domain is new).
- **Input validation** → `services/validate.service.ts`.
- **Generic, domain-free helpers** (formatting, class merging, date/string
  utils) → `src/lib/utils.ts`, or a new focused file in `src/lib/` (e.g.
  `src/lib/format.ts`) when `utils.ts` would become a grab-bag.
- **Repeated JSX** → a shared component; check `src/components/ui/` for an
  existing shadcn primitive before writing a new one.

Copy-pasting a block between two files is a defect, not a shortcut.

## React best practices (how strong engineers write React)

- **Named function components with typed props.** Define a `Props`
  interface/type per component; never `any`, never untyped destructuring.
  Pages/components use named exports, matching the existing files.
- **Composition over configuration.** Prefer `children` and small composed
  components over boolean-flag props that make one component render five
  different things.
- **State lives where it's used.** Colocate state in the lowest component
  that needs it; lift it only when two siblings genuinely share it. Don't
  reach for context or a global store when props are enough.
- **Derive, don't duplicate state.** Anything computable from existing
  state/props is a `const` (or `useMemo` if measurably expensive) — never a
  second `useState` kept in sync manually.
- **Hooks discipline.** Hooks at top level only (no conditionals/loops);
  exhaustive, honest dependency arrays — never silence the rule by omitting
  deps; every `useEffect` with a subscription/listener returns a cleanup
  (see the `onAuthStateChange` cleanup in `App.tsx`).
- **`useEffect` is a last resort** — for synchronizing with external
  systems (subscriptions, timers, browser APIs), not for computing values
  or handling user events. If an effect just sets state from props,
  restructure instead.
- **Handle the three UI states.** Every data-driven view handles loading,
  error, and empty explicitly. Surface errors with `toast.error` from
  `sonner` (the established pattern) — never a swallowed catch or a bare
  `console.log`.
- **Async safety.** Guard state updates after `await` against unmounted or
  stale-request situations when the effect can re-run; wrap `await` calls
  in try/catch at the boundary where the user gets feedback.
- **Keys and lists.** Stable, unique `key`s from data ids — never array
  index for reorderable/mutable lists.
- **Keep components small.** A component that scrolls more than ~150 lines
  or renders unrelated concerns should be split. Extract custom hooks
  (`useXyz`) when stateful logic repeats across components.
- **Accessibility is not optional.** Semantic elements (`button`, `nav`,
  `label`), `label`s wired to inputs (see `components/ui/label.tsx`),
  `alt` on images, keyboard-reachable interactions. shadcn/ui primitives
  handle most of this — use them instead of styled `div`s.
- **Styling** via Tailwind classes merged with `cn()`; variants via
  `class-variance-authority` as done in `components/ui/button.tsx`. No
  inline `style` objects and no new CSS files unless truly global.

## Security is mandatory

- **Never introduce XSS sinks.** No `dangerouslySetInnerHTML`, no
  `eval`/`new Function`, no assigning user input into `href`/`src` without
  validating the scheme (block `javascript:` URLs). React's default
  escaping only protects you if you stay inside it.
- **No secrets in the client.** Only `VITE_`-prefixed public config
  (Supabase URL, anon key, backend URL) may be read via `import.meta.env`
  — anything sensitive belongs in the backend. Never hardcode keys.
- **Auth goes through the established flow.** Session state comes from
  `supabase.auth` (PKCE); backend calls attach the token via `authFetch`,
  which also handles 401 → sign-out + redirect. Never store tokens in
  `localStorage` yourself, never build auth headers by hand, never log
  tokens or session objects.
- **Route guarding follows `App.tsx`'s pattern** — protected routes render
  behind a session check with `<Navigate>` fallback. Client-side guards are
  UX only: the backend enforces the real authorization, so never treat a
  hidden button as a security control.
- **Validate and trim user input** with `services/validate.service.ts`
  before sending it anywhere, and never render raw error/server strings
  into HTML contexts beyond plain text.

## Code quality standards

- **TypeScript strictness.** Explicit types on exported function signatures
  and props; no `any` (use `unknown` + narrowing when a type is genuinely
  dynamic); union literal types for closed sets (`'admin' | 'viewer'`).
- **No magic values.** Repeated strings/numbers (routes, limits, keys)
  become named constants; shared domain values live next to their type in
  `src/types/`.
- **Fail fast, guard early.** Early returns for invalid/empty states; keep
  the happy path unindented.
- **Immutability.** Never mutate state, props, or arrays in place — always
  produce new objects (`map`/`filter`/spread).
- **Naming.** Components `PascalCase`, hooks `useCamelCase`, functions and
  variables `camelCase`, event handlers `handleXxx` passed as `onXxx`
  props. Files match the existing conventions (`<Page>.tsx`,
  `<domain>.service.ts`, `<domain>.type.ts`).
- **No abbreviations in names.** Variables, functions, props, and loop
  variables use full words: `users.map((user) => ...)`, never
  `users.map((u) => ...)`; `notification`, never `notif`. The only accepted
  abbreviations are the universally understood ones (`idx`, `err`, `id`,
  `ref`, `url`).
- **Comments explain why, not what**; delete dead code instead of
  commenting it out. YAGNI — no speculative props, wrappers, or state
  managers nothing uses today.

## UI copy and icons

Every string and icon the user sees follows these rules — labels, buttons,
toasts, empty states, validation and error messages:

- **Never use emojis.** Icons come from `lucide-react` (already the
  project's icon library) so the UI stays professional and consistent.
- **No jargon.** Write copy a 5th grader understands: short sentences,
  everyday words. "We couldn't save your changes.", not "Persistence
  operation failed.".
- **Speak to one user as "you".** "Check your inbox to confirm your
  email.", not "Users should check their inbox.". Warm and direct, like
  you're talking to a single person.

## Testing is mandatory

Every service function, utility, custom hook, and component with logic you
add or change must ship with a matching `*.test.ts(x)` in the same change —
not a follow-up. A change isn't done until the tests exist and pass. Use
Vitest + React Testing Library (see the `react-testing` skill for the
one-time setup if the project doesn't have it yet, and for the exact
per-kind patterns). Test user-visible behavior (what renders, what happens
on click), not implementation details; mock at the service boundary, not
deep inside components.

## Skills

Task-oriented, step-by-step recipes live in `.agents/skills/`, one folder
per skill:

```
.agents/skills/{SKILL_NAME}/SKILL.md          # when to use it + steps
.agents/skills/{SKILL_NAME}/resources/        # reference docs, code templates
```

Available skills:

- **`react-component`** — create a page or component following the
  project's composition, props, state, and styling conventions.
- **`react-service`** — create or extend a `services/` module for a backend
  domain (typed functions, `authFetch`, shared types).
- **`react-shared-code`** — extract duplicated logic into
  `services/`/`src/lib/` or a shared component, safely.
- **`react-testing`** — Vitest + React Testing Library setup and the exact
  test pattern per kind (component, service, hook, util).
- **`react-security`** — the security checklist applied to frontend
  changes (XSS sinks, auth flow, env vars, safe rendering).

Before generating new code with AI, check whether one of these skills
covers the task and follow it instead of improvising a new pattern.

## Finishing a task

Every finished task must end with a git-ready summary in the final
response, even when you are not asked to commit:

- **Summary** — one line in imperative mood, like a commit title
  (e.g. `add notifications page with unread badge`).
- **Description** — a short body listing what was created/changed, the
  files or components touched, and any manual steps left for the user.

This gives the user copy-paste material for the commit and a reliable
record of what the task actually did.
