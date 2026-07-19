# Elite Trainer Spin Club Landing Page

A fast, mobile-first digital business card for Jessie Williams and Elite Trainer Spin Club.

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm test
npm run build
```

## Production

The multistage Docker image builds the Vite application and serves the static output with Caddy. Railway uses `railway.json` and the root `Dockerfile`; `/health` is available for deployment checks.
