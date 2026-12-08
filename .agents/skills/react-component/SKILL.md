---
name: react-component
description: Use when creating a new page, feature component, or custom hook in this React frontend — composition, typed props, state placement, styling with Tailwind/shadcn, and the loading/error/empty pattern.
---

# Create a page or component

Read `AGENTS.md` at the repo root first. This skill covers the UI layer;
data access belongs in a service (`react-service` skill) — a component
never calls `fetch` or Supabase directly.

## Decide what you're building

- **A route?** → `src/pages/<Page>.tsx`, named export, registered in
  `src/App.tsx`'s route table. Protected routes follow the existing
  session-check + `<Navigate>` pattern.
- **Shared across features?** → `src/components/<Name>.tsx`.
- **Scoped to one feature?** → `src/components/<area>/<Name>.tsx`
  (e.g. `components/settings/TeamSection.tsx`).
- **A design-system primitive?** → check `src/components/ui/` first; those
  are shadcn/ui-generated. Add new primitives via the shadcn CLI, don't
  hand-write or hand-edit files in `ui/`.
- **Reusable stateful logic?** → a custom hook `src/hooks/use<Name>.ts`
  (create the folder on first use), returning a typed object.

## Steps

1. **Check for an existing component/hook/util that already does this** —
   duplication is a defect (see `react-shared-code` skill).
2. Define a typed `Props` interface — no `any`, no untyped destructuring.
   Callbacks are `onXxx: (arg: T) => void`; implement handlers as
   `handleXxx`. See `resources/component.example.tsx`.
3. Keep state minimal and local:
   - Derive computed values as `const` (or `useMemo` only if measurably
     expensive) — never a second `useState` synced by hand.
   - Lift state only when siblings genuinely share it.
   - `useEffect` only to synchronize with external systems, always with
     honest dependency arrays and a cleanup for subscriptions/timers
     (see `App.tsx`'s `onAuthStateChange` for the reference pattern).
4. If the component fetches data (pages mostly), call the domain service
   and handle **all three states** — loading, error (via `toast.error`
   from `sonner`), and empty — before the happy path. See
   `resources/data-page.example.tsx`.
5. Style with Tailwind classes merged via `cn()` from `src/lib/utils.ts`;
   variants via `class-variance-authority` following
   `components/ui/button.tsx`. Compose shadcn primitives (`Button`,
   `Card`, `Input`, `Label`) instead of styling raw `div`s — they carry
   the accessibility behavior for free.
6. Accessibility: semantic elements, `Label` wired to every `Input`,
   `alt` on images, interactions reachable by keyboard.
7. Lists render with stable `key`s from data ids — never the array index
   for anything that can reorder or mutate.
8. Keep it small: past ~150 lines or two unrelated concerns, split into
   child components or extract a custom hook.
9. **Tests are part of the task** — add `<Name>.test.tsx` per the
   `react-testing` skill: render, assert user-visible behavior, mock the
   service module (not `fetch`).

## What NOT to do

- No `fetch`/Supabase calls in components — that's the service layer.
- No `dangerouslySetInnerHTML`, no user input in `href`/`src` without
  scheme validation (see `react-security` skill).
- No inline `style` objects, no new global CSS.
- No default exports for new pages/components — the codebase uses named
  exports.
- No prop drilling three levels deep to avoid extracting a component or
  hook — restructure instead.
