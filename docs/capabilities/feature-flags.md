---
kai-capability: feature-flags
provider: firestore
environments: [qa, prod]
kai-reads: false
---

# Feature flags

Deploying is not releasing: a user-visible change ships switched off, behind a flag declared in
`packages/contracts/src/flags.ts`, and is turned on later without another deploy. Flags are evaluated in the API
behind `FlagsProvider`; the provider is chosen with `FLAGS_PROVIDER` (`firestore` by default, `launchdarkly`,
`remote-config`, `memory`). How to declare, wrap, roll out and remove one: `docs/FLAGS.md`.

## Rules

- A user-visible change ships behind a flag declared in the contracts, with the current behavior as its default.
- Both branches work and the behavior test covers both (`apps/e2e/src/flags.spec.ts` shows how to flip one).
- The PR says the flag and the metric that would stop its rollout ("Rollout" in the PR template).
- Never an email or a name in a flag context: ids only.
- Remove the flag once it is fully rolled out; `apps/api/src/arch/flags.spec.ts` fails on a stale one.

## What Kai reads

Nothing yet. With the own provider, Kai can list the flags through `GET /workspaces/<operator>/flags` once that route
is connected; with LaunchDarkly or Remote Config, through their APIs.
