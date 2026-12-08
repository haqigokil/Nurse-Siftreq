# Nurse-Siftreq

Nurse version of the staff leave-request site, split from kaigo-siftreq. It has its own Cloudflare Pages project (`nurse-siftreq`, https://nurse-siftreq.pages.dev), its own D1 database (`nurse-siftreq-db`) and its own secrets. Nothing here touches the kaigo site.

Staff shift / day-off request website (勤務希望申請) on Cloudflare Pages + Pages Functions + D1.

- `public/` – static site (staff page and admin dashboard)
- `functions/` – API (`/api/...`), D1 binding `DB`
- `schema/0000_init.sql` – empty database schema for a new nurse database (no staff data)

## Secrets (set in Cloudflare, never commit)
`ADMIN_PIN`, `PIN_PEPPER`. For local preview copy `.dev.vars.example` to `.dev.vars` with local-only values.

## Local preview
```
npx wrangler pages dev public
```
Uses the local D1 database. Do not switch it to remote.

## Deploy (production)
```
npx wrangler pages deploy public --project-name nurse-siftreq --branch main
```
Run from the repository root so `functions/` is bundled.

Database backups (`database-*.json/sql`, `*.zip`) contain private staff data and PIN hashes and are git-ignored on purpose.

## Automatic deploy (GitHub Actions)
Every push or merged pull request to `main` deploys to production via `.github/workflows/deploy.yml`.
Requires repository secrets `CLOUDFLARE_API_TOKEN` (Account > Cloudflare Pages > Edit) and `CLOUDFLARE_ACCOUNT_ID`.
To redeploy by hand: Actions > Deploy to Cloudflare Pages > Run workflow.

## First-time Cloudflare setup (nurse)
Run once from the repository root, logged in with `npx wrangler login`:
```
npx wrangler d1 create nurse-siftreq-db          # copy the printed database_id into wrangler.toml
npx wrangler d1 execute nurse-siftreq-db --remote --file schema/0000_init.sql
npx wrangler pages project create nurse-siftreq --production-branch main
npx wrangler pages secret put ADMIN_PIN --project-name nurse-siftreq
npx wrangler pages secret put PIN_PEPPER --project-name nurse-siftreq
```
Use a new ADMIN_PIN and PIN_PEPPER, different from kaigo. Then add the GitHub repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to this repository so pushes to `main` deploy automatically. The deploy workflow refuses to run while `wrangler.toml` still has the placeholder id or a kaigo database.
