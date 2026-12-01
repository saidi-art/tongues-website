# Pipeline API wiring (Phase 1)

No secret values in this file. Canonical contract: Forge `infra/docs/PIPELINE_PUBLIC_API.md`.

## Services

| Role | Host |
|------|------|
| Pipeline worker (private, invoker-only) | `tongues-pipeline-1029256416570.europe-west1.run.app` |
| **Public BFF** (target: `tongues-api`, unauth GET + CORS) | Set as `VITE_TONGUES_API_URL` |

Browsers must **not** call the pipeline with GCP identity tokens. Production static JS uses the public BFF only.

## Website env (build time)

| Variable | Purpose |
|----------|---------|
| `VITE_TONGUES_API_URL` | Base URL of public BFF (e.g. future `https://tongues-api-….run.app`). Empty → stub data. |
| `VITE_TONGUES_UI_LANG` | BCP-47 lang for `/v1/public/*` (default `en`). |
| `VITE_TONGUES_API_BEARER` | **Staging only** — not for production Pages (no invoker tokens in static JS). |

Pages workflow passes URL/lang/bearer into `npm run build`.

## Client → BFF (when live)

| UI | HTTP |
|----|------|
| Search | `GET /v1/public/search?q=&lang=&limit=&offset=` |
| Home “New today” | `GET /v1/public/launches/today?lang=&limit=` |
| Launch detail (when BFF adds it) | `GET /v1/public/launches/:id?lang=` |
| Why panel (when BFF adds it) | `GET /v1/public/launches/:id/why?…` |

Response items use Forge fields (`launch_id`, `name`, `maker`, `first_seen_at`, `ai_provenance`, …); `src/api/mappers.ts` maps into UI types. Dial reorder stays client-side.

Pipeline **live today** (invoker-only): `GET /health`, `GET /slots` (plain text). `/v1/public/*` is implemented on the BFF after `display_ready` rows exist.

## Local dev

Optional Vite proxy `/api` → pipeline with `TONGUES_PIPELINE_ID_TOKEN` in the shell (not in the bundle). Set `VITE_TONGUES_API_URL=/api` in `.env.local` only for pipeline smoke tests, not for production.

## Deploy rule

Nothing merges to `main` without Yacine review.