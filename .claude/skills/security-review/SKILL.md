---
name: security-review
description: Use when reviewing authentication, authorization, agent enrollment, secrets, telemetry privacy, Docker privileges, API exposure, or security-sensitive changes.
---

# Security review skill

Review changes against these boundaries:

1. Only authorized hosts are monitored.
2. Agent enrollment tokens are one-time and expire.
3. Each agent has a unique revocable credential.
4. Agent-to-server communication uses HTTPS.
5. Agents can access only the intended agent API.
6. Dashboard users can access only machines they own or are authorized to view.
7. Supabase service-role credentials stay server-side.
8. Secrets are absent from source, logs, frontend bundles and agent telemetry.
9. No process command-line arguments, environment variables, file contents, screenshots or user activity are collected.
10. Monitoring remains read-only; no process termination, file deletion, service restart or remote shell.
11. Docker uses least privilege and minimal read-only mounts.
12. API payloads, sizes, rates and time windows are bounded.

For each finding, state severity, affected file/flow, realistic impact and a concrete fix. Do not claim a security audit is complete merely because tests pass.
