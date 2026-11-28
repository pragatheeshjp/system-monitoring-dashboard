---
name: backend-api
description: Use when implementing the Node.js/Express API, agent ingestion, authentication, machine endpoints, metric queries, alerts, recommendations, or backend services.
---

# Backend API skill

- Use TypeScript and the existing Express conventions.
- Version endpoints under `/api/v1`.
- Separate agent-authenticated routes from user-authenticated dashboard routes.
- Agent credentials and dashboard user sessions are different identities and must use separate authentication flows.
- Validate every request at the boundary; enforce payload limits, rate limits and safe error responses.
- Enforce machine ownership/organization access for every dashboard query and mutation.
- Use idempotent batch ingestion. A retry must not create duplicate metric rows.
- Acknowledge batches only after durable database persistence.
- Use UTC timestamps and bounded time-window queries.
- Keep database access behind service/repository boundaries where appropriate.
- Do not expose Supabase service-role keys or raw database errors.
- Add structured logs with correlation IDs, but redact secrets and sensitive fields.
- Support agent heartbeat, configuration retrieval, credential revocation and version reporting.
- Test authorization failures, invalid payloads, duplicate batches, partial failures, pagination and timeouts.
