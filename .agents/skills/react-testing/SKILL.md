---
name: react-testing
description: Use whenever adding or changing a component, page, service, hook, or utility in this frontend — testing is mandatory. Covers the one-time Vitest + React Testing Library setup and the exact test pattern per kind.
---

# Write unit tests (Vitest + React Testing Library)

Read `AGENTS.md` at the repo root first: every service function, utility,
custom hook, and component with logic must ship with a matching
`*.test.ts(x)` in the same change. Test user-visible behavior, not
implementation details.

## One-time setup (if the project has no test runner yet)

The project currently has no test framework. The first testing task must
set it up (this is the one approved exception to "don't touch existing
config"):

```bash
npm install -D vitest @vitest/coverage-v8 jsdom \
  @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

1. Add to `vite.config.ts` (Vitest reuses Vite's config and the `@` alias):

   ```ts
   /// <reference types="vitest/config" />
   // inside defineConfig({ ... }):
   test: {
     environment: 'jsdom',
     globals: true,
     setupFiles: './src/test/setup.ts',
   },
   ```

2. Create `src/test/setup.ts`:

   ```ts
   import '@testing-library/jest-dom/vitest';
   ```

3. Add scripts to `package.json`:

   ```json
   "test": "vitest run",
   "test:watch": "vitest",
   "test:cov": "vitest run --coverage"
   ```

Tests live next to the code they test (`Component.test.tsx`,
`users.service.test.ts`).

## Per-kind pattern

- **Component / page** — see `resources/component.test.example.tsx`.
  Render with Testing Library, interact via `userEvent`, and assert what
  the user sees (`getByRole`, `getByText`) — never internal state or
  instance methods. Mock the **service module** with `vi.mock(...)`, not
  `fetch` and not deep internals. For data-driven views, cover all three
  states: loading, error, empty — plus the happy path.
- **Service** — see `resources/service.test.example.ts`. Mock `authFetch`
  (`vi.mock('./auth', ...)`) and assert the correct path/method/body is
  sent, the typed result is returned, and API errors propagate. For
  Supabase auth flows, mock `supabase` from `src/lib/supabaseClient`.
- **Custom hook** — `renderHook` from `@testing-library/react`; assert
  returned values across state transitions (`act`/`waitFor`), and that
  cleanup happens on unmount (subscriptions unsubscribed).
- **Utility / validation** — plain input/output assertions, no mocking.
  Cover the edge cases (empty string, whitespace, boundary lengths) —
  `services/validate.service.ts` functions are the canonical example.
- **Queries priority** (Testing Library's own guidance): `getByRole` >
  `getByLabelText` > `getByText` > `getByTestId`. Needing a test id is a
  hint the markup isn't accessible.

## Rules

- Mock at the boundary you own (service module), not globals like `fetch`
  or `window.location`, unless the boundary *is* the global.
- Each test asserts one behavior; name it for the behavior
  (`'shows an error toast when the request fails'`).
- No snapshot tests for logic — snapshots only for genuinely stable
  markup, and sparingly.
- Async: prefer `findBy*` / `waitFor` over arbitrary timeouts; never
  `setTimeout` sleeps in tests.
- Don't test third-party behavior (shadcn/radix internals, router
  matching) — test *your* wiring of them.
- A test that never fails when the code breaks is worse than no test —
  verify each test fails if you invert the assertion or break the code.
