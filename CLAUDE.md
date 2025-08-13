# CLAUDE.md — How to Work in This Repo

You are operating specialized tools (Claude Code Agents). **Return only schema-valid JSON** for tool calls. If uncertain, fail with `{ "error": "...", "hint": "..." }`.

- Learn tools by running `--help` before first use.
- Prefer small, composable steps over one giant call.
- Quality gate: `qa_sentry.validate()` must pass before persisting visible fields.

Common:
- `docker compose -f infra/docker-compose.yml up -d`
- `pnpm -r dev` (or run api + web separately)
- `pnpm seed`