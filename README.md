# System Monitoring Dashboard

Centralized, read-only monitoring for authorized physical machines and VMs.
Agent (Windows/Linux) -> Express API -> Supabase PostgreSQL -> Next.js dashboard.

See `CLAUDE.md` for architecture and rules.

## Requirements

- Node.js 24 (`.nvmrc`)
- pnpm (`npm i -g pnpm`)
- Docker (later phases)

## Setup

```
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Copy each `apps/*/.env.example` to `.env` and fill in values. Never commit `.env` files.

## Layout

- `apps/web`, `apps/api`, `apps/agent`
- `packages/shared-types`, `validation`, `api-contracts`, `config`
- `supabase/`, `infrastructure/`, `.github/workflows/`

Package scope: `@sysmonpra/*`.
