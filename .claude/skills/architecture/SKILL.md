---
name: architecture
description: Use when planning or changing the system architecture, workspace structure, module boundaries, data flow, or cross-service integration.
---

# Architecture skill

- Read the root `CLAUDE.md` first.
- Preserve the architecture: host agent → Express API → Supabase; Next.js dashboard → Express API.
- Never let agents access Supabase directly or the browser connect directly to agents.
- Keep frontend, backend and agent independently deployable within the monorepo.
- Prefer shared TypeScript contracts and runtime validation packages.
- Treat machine ID as stable identity; IP address is mutable metadata.
- Keep platform-specific host collection behind Windows/Linux adapters.
- Distinguish host metrics from container metrics.
- Before changing boundaries, explain the benefit, operational impact and alternatives.
- For architecture proposals, include component responsibility, data flow, failure modes, security boundaries and test strategy.
