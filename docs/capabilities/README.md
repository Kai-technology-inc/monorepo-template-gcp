# Product capabilities

What this product can count on beyond its code: tests that run on every PR, a QA environment, releases, feature flags,
error tracking, analytics… One file per capability, so an agent reads only the one its task touches.

- **One file per capability**, `docs/capabilities/<id>.md`, and **one row per file** in the "Product capabilities"
  table of `AGENTS.md`. The row is what makes every session know the capability exists; the file says how to use it.
- **The header is read by tools, as is.** Kai's AI Software Factory reads it to place the project on its ladder:

  ```markdown
  ---
  kai-capability: feature-flags # the id: one of the ids below
  provider: firestore # who provides it: a vendor id, or custom:<name>
  environments: [qa, prod] # where it is on
  kai-reads: false # whether Kai reads it through a connection
  ---
  ```

- **The body says**: what it is and with which provider; how it is used in this repository, with an example from the
  code; the rules it adds ("a user-visible change ships behind a flag"); how to test it locally and in QA; what Kai
  reads; and what is not done.
- **Changed only through a pull request**, like code. When a capability changes provider, its file changes in the same
  PR as the code.

Ids: `tests-ci`, `deliver-qa`, `production`, `feature-flags`, `dependencies`, `errors`, `logs-health`, `infra-cost`,
`product-analytics`, `user-activity`, `feedback`, `rollouts`, `experiments`, `performance`. (`code` and `context` need no
file: they are the repository and `AGENTS.md` itself.)
