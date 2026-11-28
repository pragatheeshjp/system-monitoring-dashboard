---
name: testing-devops
description: Use when writing tests, setting up GitHub Actions, Docker builds, CI/CD, release workflows, or deployment automation.
---

# Testing and DevOps skill

## Tests
- Unit-test pure business logic and metric normalization.
- Test agent collectors with platform mocks.
- Test SQLite queue persistence, retry/backoff and idempotency.
- Integration-test agent ingestion and dashboard API routes.
- Test user ownership and agent credential revocation.
- Test migrations and retention/aggregation jobs.
- Add frontend tests for machine selection, loading/error/offline states and charts.
- Do not use real production credentials in tests.

## CI
For affected packages, run formatting, lint, TypeScript checks, unit/integration tests and build verification.
Use GitHub Actions with least-privilege permissions and pinned or controlled action versions.
Do not print secrets in CI logs.
Use branch/PR workflow; protect `main`.

## Docker
- Use multi-stage builds where useful.
- Run services as non-root where practical.
- Use health checks and persistent volumes for stateful services.
- Keep secrets out of image layers and build arguments.
- Pin image tags deliberately and document update strategy.
- Do not use privileged mode by default.
- Clearly distinguish development Compose configuration from production deployment.

## Releases
- Build/test before publishing images.
- Tag images with immutable commit/version identifiers in addition to any convenience tag.
- Document rollback and database migration compatibility.
- Never deploy to production or run destructive migrations without explicit approval.
