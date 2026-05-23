# blok-web

Marketing one-pager + legal pages + share-link preview for [BLOK Interval Timer](https://github.com/LieutenantBob/blok).

Vite + React + react-router-dom, deployed to Cloudflare Pages.

## Routes

- `/` — landing page (`src/App.jsx`)
- `/privacy` — privacy policy (`src/pages/Privacy.jsx`)
- `/terms` — terms of use (`src/pages/Terms.jsx`)
- `/support` — support page (`src/pages/Support.jsx`)
- `/import?d=<encoded>` — decodes a BLOK share link and offers "Open in BLOK" / store install (`src/pages/Import.jsx`)

## Develop

```
npm install
npm run dev
```

## Deploy

**Automatic** — pushes to `main` trigger `.github/workflows/deploy.yml`, which builds and deploys to Cloudflare Pages via `cloudflare/wrangler-action@v3`.

**Manual** (one-shot, from a logged-in `wrangler` CLI):

```
npm run deploy
```

## One-time setup for automatic deploys

The GitHub Actions workflow needs two repo secrets:

| Secret | Where to get it |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare dashboard → My Profile → API Tokens → Create Token → use the **"Edit Cloudflare Workers"** template (it grants the Pages permissions). |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare dashboard → any zone or Workers/Pages overview → right sidebar shows the account ID. |

Add them under **Settings → Secrets and variables → Actions → New repository secret** on the GitHub repo.

The `wrangler.toml` already names the project (`blok-web`), so the workflow uses `pages deploy ./dist --project-name=blok-web` without needing extra config.
