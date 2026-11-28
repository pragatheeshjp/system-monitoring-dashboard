---
name: frontend-dashboard
description: Use when implementing the Next.js/React monitoring dashboard, machine selector, charts, process explorer, alerts, recommendations, or settings UI.
---

# Frontend dashboard skill

- Use Next.js with React and TypeScript; do not create a separate React app.
- The browser communicates with the Express API, not agents or privileged Supabase services.
- Keep API calls and UI components separated using the existing project conventions.
- Machine selection is based on stable machine ID and must scope all machine-specific data.
- Show current IP only as metadata.
- Clearly distinguish online, offline, agent error, never connected and stale-data states.
- Display last sample/last heartbeat timestamps.
- Show unavailable GPU/sensor metrics as unavailable; never substitute invented values.
- Provide loading, empty, error and offline states for every data view.
- Historical queries must use bounded time ranges and server-side aggregation when needed.
- Build responsive, accessible charts and tables; support process sorting/filtering/pagination.
- Avoid excessive polling. Start with a configurable refresh interval around five seconds; stop or reduce refresh when the page is inactive where practical.
- Do not expose agent credentials, Supabase service-role keys or internal error details.
- Test machine switching, stale data, empty data, API errors, authorization boundaries and responsive layouts.
