# Pipeline API wiring (Phase 1)

No secret values in this file.

## Live service (Fo 1 Dec)

| Service | Cloud Run host (europe-west1) |
|---------|-------------------------------|
| Pipeline | `tongues-pipeline-1029256416570.europe-west1.run.app` |

Cloud Run requires an **identity token** (or equivalent) on every request. Browsers cannot mint GCP identity tokens; the static site must call a **public edge** (BFF or gateway) that holds service auth server-side.

## Website env (build time)

| Variable | Purpose |
|----------|---------|
| `VITE_TONGUES_API_URL` | Base URL for the **public** Results API (e.g. future `https://api.tongues.kubeai.info` or same-origin BFF). When empty, the app uses stub data. |
| `VITE_TONGUES_API_BEARER` | Optional bearer for interim builds (GitHub Actions secret only). Prefer a BFF so this is not embedded in client JS long term. |

Set in GitHub: **Settings \u2192 Secrets and variables \u2192 Actions** (`vars` + `secrets`). Pages workflow passes them into `npm run build`.

## Client endpoints (when live)

| UI | HTTP |
|----|------|
| Search | `GET /v1/search?q=&dial=` |
| Home \u201cNew today\u201d | `GET /v1/home/strip` |
| Launch detail | `GET /v1/launches/:id` |
| Why panel | `GET /v1/launches/:id/why?dial=` |

Pipeline worker today exposes `/health` and `/slots` (LLM slot keys), not the v1 routes above. Forge implements v1 on the public edge.

## Local dev proxy

Copy `.env.example` to `.env.local`. Optional `TONGUES_PIPELINE_ID_TOKEN` in the shell environment is attached by the Vite dev proxy (not shipped to the browser bundle).

## Deploy rule

Nothing merges to `main` without Yacine review.
