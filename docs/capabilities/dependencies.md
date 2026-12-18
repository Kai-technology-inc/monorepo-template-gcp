---
kai-capability: dependencies
provider: github
kai-reads: true
---

# Dependencies and secrets

Dependabot opens grouped update PRs every week (`.github/dependabot.yml`); a major version arrives alone. Turn on
GitHub secret scanning and push protection in the repository settings.

## Rules

- A new dependency says why in its PR: what it solves and why what is already here is not enough. Shared versions go
  in the catalog of `pnpm-workspace.yaml`; one with an install script goes in `allowBuilds` with its reason.
- A secret never goes into the repository: it goes to Secret Manager and the deploy configuration (`docs/DEPLOY.md`).
  `.env.example` files carry the name, never the value.

## What Kai reads

The Dependabot and secret scanning alerts.
