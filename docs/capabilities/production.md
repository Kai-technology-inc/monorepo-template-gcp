---
kai-capability: production
provider: github-actions
environments: [prod]
kai-reads: true
---

# Production

Production ships only when a person creates a GitHub Release `v*` targeting an `rc*` tag that passed QA;
`deploy-prod.yml` deploys it after the `prod` environment's approval. No agent creates `v*` tags or releases.

## How it is used

- Every PR says what changes for the person using the product ("Request" in the PR template): the release notes are
  generated from them.
- What has to be done by hand when shipping (a variable, a secret, a data change) goes in the PR and in the release.

## What Kai reads

The releases and their dates: each one is a launch.
