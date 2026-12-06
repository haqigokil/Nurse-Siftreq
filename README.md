# kaigo-siftreq

Staff shift / day-off request website (勤務希望申請) on Cloudflare Pages + Pages Functions + D1.

- `public/` – static site (staff page and admin dashboard)
- `functions/` – API (`/api/...`), D1 binding `DB`
- `migrations/` – D1 migrations

## Secrets (set in Cloudflare, never commit)
`ADMIN_PIN`, `PIN_PEPPER`. For local preview copy `.dev.vars.example` to `.dev.vars` with local-only values.

## Local preview
```
npx wrangler pages dev public
```
Uses the local D1 database. Do not switch it to remote.

## Deploy (production)
```
npx wrangler pages deploy public --project-name kaigo-siftreq --branch main
```
Run from the repository root so `functions/` is bundled.

Database backups (`database-*.json/sql`, `*.zip`) contain private staff data and PIN hashes and are git-ignored on purpose.

## Automatic deploy (GitHub Actions)
Every push or merged pull request to `main` deploys to production via `.github/workflows/deploy.yml`.
Requires repository secrets `CLOUDFLARE_API_TOKEN` (Account > Cloudflare Pages > Edit) and `CLOUDFLARE_ACCOUNT_ID`.
To redeploy by hand: Actions > Deploy to Cloudflare Pages > Run workflow.
