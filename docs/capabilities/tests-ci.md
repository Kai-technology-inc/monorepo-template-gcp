---
kai-capability: tests-ci
provider: github-actions
environments: [pr]
kai-reads: true
---

# Tests and CI

Every pull request runs `pr-checks.yml`: typecheck, lint, unit tests, architecture, Firestore rules and the browser
behavior tests. A PR with a red check is not merged. `daily.yml` runs the same on `main` every day.

## Before opening a PR

- `pnpm check:changed` (what changed since `origin/main` and its dependents); `pnpm check` before a release.
- A fix starts with the test that reproduces it and fails.
- A change with a screen ships with a behavior test in `apps/e2e`: what the person does and what the web sends to the
  API (`apps/e2e/README.md`, `pnpm test:e2e`).

## Where things are

- Unit tests next to the code (`*.spec.ts`), with Vitest. Architecture rules in `pnpm test:arch`.
- Browser behavior tests in `apps/e2e`, with Playwright against the local stack (emulators, API and web).

## What Kai reads

The checks of every PR and of `main`. Kai's reviewer does not approve a PR without green checks.
