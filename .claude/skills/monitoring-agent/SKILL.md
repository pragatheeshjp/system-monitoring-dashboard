---
name: monitoring-agent
description: Use when implementing or reviewing the Windows/Linux monitoring agent, collectors, scheduling, local queue, enrollment, service installation, or Docker agent.
---

# Monitoring agent skill

## Responsibilities
- Collect authorized host-level system metrics.
- Normalize data into shared contracts.
- Buffer outbound batches durably in SQLite.
- Authenticate to the Express API and send data over HTTPS.
- Report heartbeat, agent version and health.
- Operate read-only.

## Platform boundaries
- Keep Windows and Linux implementations behind explicit platform adapters.
- Prefer native Windows Service for Windows host monitoring.
- Prefer systemd for native Linux installation.
- Linux Docker deployment is supported with documented, minimal read-only host mounts.
- Do not claim a Linux container under Docker Desktop has full visibility into the Windows host.
- GPU/sensor telemetry is best-effort and driver-dependent; return unavailable/unsupported states instead of fake values.

## Collection defaults
Use configurable defaults: CPU/RAM 2 seconds; slower GPU metrics 5 seconds; transmit batches every 5 seconds; heartbeat every 15 seconds; top process list around 5 seconds; full process inventory around 30 seconds. Do not persist full process inventories at the high-frequency metric sampling rate.

## Reliability
- SQLite queue must survive agent restarts.
- Use bounded storage, retry with exponential backoff, and remove data only after acknowledged delivery.
- Add batch IDs/idempotency keys.
- Preserve source timestamps in UTC.
- Handle network loss, API timeouts, shutdown and restart safely.
- Avoid unbounded memory buffers.

## Security
- Use one-time expiring enrollment tokens and unique per-agent credentials.
- Never hard-code secrets or log credentials.
- Never collect process command lines, environment variables, file contents or user activity.
- Do not execute remote commands or perform remediation actions.
- Avoid privileged containers; document every required capability/mount.

## Tests
Test collectors with mocked platform responses, scheduler intervals, normalization, SQLite persistence, retries, duplicate batches, credential revocation and graceful shutdown.
