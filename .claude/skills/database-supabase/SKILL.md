---
name: database-supabase
description: Use when designing PostgreSQL tables, Supabase Auth integration, migrations, RLS, indexes, retention, aggregation, or database queries.
---

# Database and Supabase skill

## Before implementing schema
Present the proposed tables, columns, types, primary/foreign keys, unique constraints, indexes, ownership model, retention policy and expected query patterns. Do not guess missing product decisions.

## Domain model
Consider profiles, machines, agents, system metrics, process snapshots, agent configurations, alerts, recommendations and metric aggregates. Keep process inventory separate from high-frequency system metrics.

## Data integrity and scale
- Use stable UUIDs or another deliberate stable identifier.
- Machine identity must not depend on IP address.
- Use UTC timestamps.
- Add indexes for `(machine_id, recorded_at)` and other actual query patterns.
- Consider time partitioning/retention and rollups as data volume grows.
- Do not write a complete process inventory every two seconds.
- Use unique batch identifiers or idempotency constraints.
- Use appropriate numeric precision and explicit units for metric fields.
- Avoid an unbounded generic JSON column as the only representation of core metrics.

## Security
- Link dashboard profiles to Supabase Auth users.
- Apply Row Level Security where appropriate.
- The Express API must enforce ownership even when using privileged server credentials.
- Never expose service-role credentials to the frontend or agent.
- Keep secrets out of migrations, seed data and logs.

## Migrations
- Make schema changes through versioned migrations.
- Never run destructive reset commands against staging or production.
- Include rollback considerations and migration tests where feasible.
