---
kai-capability: deliver-qa
provider: github-actions
environments: [qa]
kai-reads: true
---

# Delivery to QA

An `rc*` tag is a version, and `deploy-qa.yml` deploys it to QA: the API first (Functions, rules, indexes), then the
web (App Hosting). `pnpm create-version --yes` creates the tag from `main` (`docs/DEPLOY.md`).

## How it is used

- Never create tags other than `rc*` (QA) and `v*` (production).
- After a version reaches QA, the card that asked for the change gets the QA link and what to look at.
- QA configuration lives in GitHub variables and Secret Manager (`QA_*`), never in the repository.

## What Kai reads

The `rc*` tags and the runs of `deploy-qa.yml`: which commit is in QA.
