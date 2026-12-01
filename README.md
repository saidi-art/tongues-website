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

Live API: set `VITE_TONGUES_API_URL` at build time. Without it, the app uses stub data in `src/api/`.

## Deploy

Merging to `main` runs `.github/workflows/pages.yml` (GitHub Actions → Pages). Custom domain is `public/CNAME`.