# System Monitoring Dashboard — Claude Code Project Instructions

## 1. Project purpose
Build a centralized, read-only system-monitoring platform for authorized physical machines and virtual machines. Users register machines, select one from a dashboard, and inspect live and historical system usage, processes, alerts, and recommendations.

The platform supports Windows and Linux hosts. Monitoring is performed by an agent installed on each monitored host. Agents push data outbound to the central Express API over HTTPS.

## 2. Finalized technology stack
- Language: TypeScript throughout the application.
- Frontend: Next.js (React components, App Router unless the repository already establishes another convention).
- Backend: Node.js + Express.
- Database and dashboard identity: Supabase PostgreSQL + Supabase Auth.
- Infrastructure: Docker and Docker Compose.
- Source control and CI: GitHub and GitHub Actions.
- Local agent queue: SQLite.
- Package manager: pnpm workspaces, unless an existing repository already uses a different package manager. Do not migrate package managers without approval.

Next.js is the React framework. Do not create a separate React frontend application alongside Next.js.

## 3. High-level architecture
```text
Windows host / Linux host / VM
  └── Monitoring agent
      ├── Platform-specific collectors
      ├── Metric normalization and scheduler
      ├── SQLite offline queue
      └── HTTPS outbound batches
              |
              v
        Express API
          ├── Agent authentication and ingestion
          ├── User authentication and authorization
          ├── Machine and metric queries
          ├── Alerts and rule-based recommendations
          └── Supabase server-side access
              |
              v
        Supabase PostgreSQL
              |
              v
        Next.js dashboard
```

The dashboard must never connect directly to monitoring agents. Agents must never connect directly to Supabase. The Express API is the trusted boundary between agents, users, and the database.

## 4. Monorepo target structure
Use this as the intended structure. Inspect the existing repository before creating or moving files; preserve existing work.

```text
system-monitor/
  apps/
    web/                 # Next.js + React + TypeScript
    api/                 # Express + Node.js + TypeScript
    agent/               # Windows/Linux monitoring agent
  packages/
    shared-types/
    validation/
    api-contracts/
  supabase/
    migrations/
    seed.sql
  infrastructure/
    docker/
    scripts/
  .github/
    workflows/
  .claude/
    skills/
    hooks/
    settings.json
  CLAUDE.md
  pnpm-workspace.yaml
  package.json
  tsconfig.base.json
  docker-compose.yml
  README.md
```

## 5. Core product requirements
### Machine management
- A user can register and manage authorized machines.
- A machine has a stable permanent machine ID. IP address is mutable metadata, not its identity.
- Support physical machines and VMs.
- Show machine name, current IP, OS/platform, machine type, agent version, last heartbeat, and connection status.
- A machine selector filters every machine-specific dashboard view by machine ID.
- Support agent enrollment, revocation, replacement, and credential rotation.

### Monitoring
Collect, where supported:
- CPU utilization and core/thread information.
- Memory utilization and available/used memory.
- GPU utilization, memory, temperature and device details where the OS, hardware and drivers expose them.
- Disk capacity and utilization.
- Network throughput and interface information.
- System/OS details, uptime and hostname.
- Process information: top CPU/RAM processes and a full process inventory.

GPU and sensor metrics are best-effort. Never fabricate unavailable metrics. Represent unsupported or unavailable values explicitly.

### Initial collection defaults
Treat these as configurable starting defaults, not hard-coded product limitations:
- CPU/RAM sampling: every 2 seconds.
- GPU and slower-changing metrics: every 5 seconds.
- Metric batch transmission: every 5 seconds.
- Agent heartbeat: every 15 seconds.
- Top CPU/RAM process snapshots: approximately every 5 seconds.
- Full process inventory: slower configurable interval, initially approximately every 30 seconds.
- Detailed metric retention: 30 days.

Be deliberate about volume. Do not store a full process inventory every two seconds. Keep process snapshots separate from system metric time-series data. Use aggregation/retention jobs and indexed time-range queries.

### Offline operation
- Buffer unsent data in a local SQLite queue.
- Retry transient failures with exponential backoff and bounded queue retention.
- Use batch IDs / idempotency keys to prevent duplicate ingestion.
- Remove queued data only after server acknowledgement.
- Do not allow unbounded disk growth.
- Preserve event timestamps and identify the host/agent that produced each sample.

### Recommendations and alerts
- First version uses transparent rule-based analysis; AI explanations may be added later.
- Use duration, trend and hysteresis/cooldown logic to avoid alerts from brief spikes.
- Example thresholds (configurable): sustained CPU >90%, RAM >85%, disk >90%, high temperature where reliable.
- Recommendations are informational and read-only.
- Do not automatically kill processes, delete files, restart services, or modify host configuration.

## 6. Agent deployment requirements
Use one common TypeScript agent codebase with platform-specific adapters.

### Native installation
- Windows: install/run as a Windows Service with controlled startup and shutdown.
- Linux: install/run as a systemd service.
- Native mode is preferred for complete host-level process and hardware visibility.

### Docker installation
- Package the same agent for supported Linux Docker hosts.
- Mount only the host interfaces required for monitoring, such as selected read-only `/proc` and `/sys` paths.
- Use host PID/network visibility only where justified and document the trade-offs.
- Persist the SQLite queue in a dedicated volume.
- Apply least privilege; avoid `--privileged` unless a documented, unavoidable requirement is approved.
- Distinguish host metrics from container metrics.
- Docker Desktop on Windows commonly runs Linux containers inside a Linux VM; a Linux container must not be represented as having complete visibility into the Windows host. Recommend the native Windows Service for Windows host monitoring.

## 7. Security and privacy rules
- Monitoring is read-only in the initial release.
- Only monitor machines the operator owns or is explicitly authorized to monitor.
- Use HTTPS for agent-to-API communication.
- Use a one-time, expiring enrollment token to enroll an agent.
- Issue a unique credential per agent; support revocation and rotation.
- Never store raw agent secrets in source control or logs. Store only hashes/metadata server-side where appropriate.
- Never put Supabase service-role credentials in frontend code or agent configuration.
- The agent authenticates only to the Express API.
- Use Supabase Auth for dashboard users and enforce ownership/organization authorization on every API request.
- Use database constraints and Row Level Security where applicable. The privileged server-side API must still enforce application authorization.
- Do not collect process command-line arguments, environment variables, file contents, keystrokes, screenshots, or user activity in the initial product.
- Do not log tokens, passwords, connection strings, or sensitive payloads.
- Validate all inbound data at API boundaries; enforce payload size and rate limits.

## 8. Engineering rules
- Use strict TypeScript. Avoid `any`; explain and narrowly isolate unavoidable exceptions.
- Prefer small modules with explicit responsibilities and dependency injection at platform boundaries.
- Share DTOs and validation schemas through workspace packages; do not duplicate API contracts.
- Validate external input at runtime (for example, with Zod if that dependency is selected).
- Use UTC timestamps in storage and APIs; render local time in the UI.
- Use stable IDs for entities; never use IP address as a primary key.
- Add indexes for common machine/time queries.
- Keep secrets in environment variables or an appropriate secret store; commit only `.env.example` with placeholders.
- Include meaningful error handling, structured logs, and graceful shutdown.
- Add tests for business rules, validation, auth/ownership, collectors, retries, and idempotent ingestion.
- Do not silently swallow errors or return fake metric values.
- Do not introduce a new dependency without explaining why it is needed.
- Follow the existing code style and package scripts after inspecting the repository.

## 9. Database design principles
Expected logical entities include:
- `profiles` linked to Supabase Auth users.
- `machines` with owner/organization, permanent machine ID, display name, OS, machine type and current IP metadata.
- `agents` with machine relation, version, installation type, credential hash/metadata, status and last heartbeat.
- `system_metrics` for time-series metrics.
- `process_snapshots` / process records separate from system metrics.
- `agent_configurations`.
- `alerts`.
- `recommendations`.
- `metric_aggregates` where needed.

Do not assume this list is the final physical schema. Before implementing migrations, propose exact columns, types, keys, indexes, constraints, retention strategy and ownership model. Avoid storing high-frequency metrics in an unbounded generic JSON blob when typed columns or a deliberate extensible schema are more appropriate.

## 10. API principles
Use versioned routes under `/api/v1`.
Keep agent routes and dashboard/user routes logically separate.
Agent routes require agent-specific authentication; dashboard routes require user authentication and resource ownership checks.
Validate request and response contracts.
Support batch ingestion, idempotency, server acknowledgement, pagination and bounded time windows.
Do not expose internal database errors or secrets to clients.

## 11. Frontend principles
- Build an accessible, responsive monitoring dashboard.
- Include overview, machine monitoring, process explorer, alerts, recommendations and machine/agent settings.
- Provide a clear machine selector and visible connection/last-seen state.
- Include CPU, memory, GPU, disk and network cards/charts where metrics are available.
- Historical charts must query a bounded time range and use aggregation for longer ranges.
- Show missing/unsupported metric states clearly.
- Avoid presenting stale data as live; display last sample time.
- Keep loading, empty, error and offline states explicit.

## 12. Git and CI workflow
- Work on feature branches; do not commit directly to `main` unless explicitly requested.
- Before committing, run relevant formatting, lint, typecheck and tests.
- CI should validate affected workspace packages, run tests, and verify builds.
- Use pull requests for review.
- Never force-push, rewrite shared history, or delete branches without explicit approval.
- Do not run destructive database reset/seed commands against a non-local environment.

## 13. How Claude should work
1. Inspect the repository and report what already exists before making structural changes.
2. For non-trivial work, provide a short implementation plan and identify assumptions.
3. Implement in small, reviewable steps.
4. Do not invent credentials, production URLs, schema details, or deployment configuration.
5. Ask before destructive operations, paid services, production changes, or scope-changing architecture decisions.
6. After changes, summarize files changed, commands run, test results, and remaining risks.
7. If requirements conflict, follow explicit user decisions in the conversation and update this document only with user approval.

## 14. Recommended implementation sequence
1. Inspect repo and establish workspace/tooling.
2. Define shared domain types, validation schemas and API contracts.
3. Finalize database schema and migrations.
4. Build agent enrollment, identity, scheduler, collectors and SQLite queue.
5. Build Express authentication, ingestion and machine APIs.
6. Build Next.js machine overview and monitoring views.
7. Add process explorer, history, alerts and recommendations.
8. Package native Windows/Linux agents and Linux Docker agent.
9. Add CI, deployment, observability, security and retention jobs.

For the first end-to-end vertical slice, target an Ubuntu VM agent → Express API → Supabase → Next.js dashboard. Then add Windows native collection and Docker deployment.
