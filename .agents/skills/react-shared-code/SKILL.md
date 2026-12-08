---
name: react-shared-code
description: Use when the same logic or JSX is about to exist in two places — decide where shared code belongs (services/, src/lib/, a shared component, or a custom hook) and extract it without breaking existing callers.
---

# Extract shared code (kill duplication)

Read `AGENTS.md` at the repo root first. Copy-pasting a block between two
files is a defect. This skill is the decision procedure for where shared
code lives and how to extract it safely.

## First: prove it's actually duplicated

Search before writing (`grep -rn "<function or distinctive string>" src services`).
Three outcomes:

- **It already exists once** → import it from where it is; done.
- **It exists twice+ (or is about to)** → extract per the table below.
- **It doesn't exist** → write it once, directly in its correct home.

## Where shared code belongs

| Kind of code | Destination |
|---|---|
| Backend/Supabase calls | `services/<domain>.service.ts` (see `react-service` skill) |
| Input validation / normalization | `services/validate.service.ts` |
| Generic, domain-free helpers (formatting, dates, strings) | `src/lib/utils.ts`, or a new focused `src/lib/<topic>.ts` when `utils.ts` would become a grab-bag |
| Domain constants / closed value sets | next to the domain type in `src/types/<domain>.type.ts` |
| Repeated JSX / visual patterns | a shared component in `src/components/` (check `src/components/ui/` for an existing shadcn primitive first) |
| Repeated stateful logic (fetch-on-mount, form state, subscriptions) | a custom hook `src/hooks/use<Name>.ts` |

## Extraction rules

1. **Extract, then substitute — in the same change.** Create the shared
   version, point every duplicate call site at it, and delete the copies.
   Leaving "the old one for now" defeats the purpose.
2. **Don't change behavior while extracting.** The extraction commit is
   mechanical; if the copies differ subtly, either parameterize the
   difference explicitly or stop and flag it — don't silently pick one
   behavior for both callers.
3. **Name by what it does, not where it came from**
   (`formatCurrency`, not `dashboardHelper`).
4. **Keep it dependency-light.** Code in `src/lib/` must not import from
   `services/`, pages, or components — it's the bottom layer. A helper
   that needs a service belongs in that service.
5. **Generalize only to the current call sites.** Two callers define the
   API; don't add options for hypothetical third callers (YAGNI).
6. **Test the shared version** — extracting logic into one place is the
   moment it becomes cheap to unit-test: add `*.test.ts` covering the
   edge cases both call sites relied on (see `react-testing` skill), and
   run existing tests to prove the substitution changed nothing.

## What NOT to do

- Don't create `src/lib/helpers.ts` / `misc.ts` dumping grounds — focused
  files with clear names.
- Don't extract two-line trivia into an abstraction that's harder to read
  than the duplication (a `cn()` call repeated is fine; business logic
  repeated is not).
- Don't move code and reformat/rename everything around it in the same
  change — keep the diff reviewable.
- Don't turn a component into a config-driven mega-component to "share"
  it — prefer composition (`children`, small pieces) over boolean-flag
  props.
