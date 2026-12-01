# Tongues website

Phase 1 public shell for [tongues.kubeai.info](https://tongues.kubeai.info) (GitHub Pages).

## Dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Live API: set `VITE_TONGUES_API_URL` at build time (GitHub Actions vars). Optional `VITE_TONGUES_API_BEARER` secret. Without URL, the app uses stub data. See `docs/PIPELINE_WIRING.md`.

## Deploy

Merging to `main` runs `.github/workflows/pages.yml` (GitHub Actions \u2192 Pages). Custom domain is `public/CNAME`.
