# Live website handoff backup

Captured **5 December 2026 (Japan time)** from [https://kaigo-siftreq.pages.dev/](https://kaigo-siftreq.pages.dev/).

The live website is open in the browser on the admin dashboard. The backup is in this folder and `live-handoff-backup-20261205.zip` is the portable copy.

## What's included

- `public/`: 21 public files fetched directly from the live domain.
- `functions/`: the Pages Functions source retained for the current live release.
- `wrangler.toml` and `migrations/`: project binding metadata and member-name migration.
- `database-live.json`: read-only snapshot of all application tables, including settings, members, requests, history, and schema.
- `database-restore.sql`: schema plus snapshot data for restoring into a **new, empty** D1 database.
- `manifest.json`: capture time, production health/version, row counts, and SHA-256 for files.
- `live-website-open.jpg`: the live admin dashboard as opened for handoff.

## Important

The database snapshot contains private staff request/history data and PIN hashes. Keep it local and share it only with an AI/service you trust. The archive intentionally excludes production credentials, Cloudflare tokens, and `.dev.vars`.

The website answered health checks successfully at capture time. Health reported version `1.4.14`, deployment marker `calendar-accent-buttons-1414`, and 17 active staff. The database also has one inactive example member.

To create a local preview, use a separate local `.dev.vars` with local-only credentials, then run `wrangler pages dev public`. The D1 binding uses Wrangler's local database by default. Do not switch it to remote when previewing.

To restore database data, create a new empty D1 database, review `database-restore.sql`, and import it there. Do not run the file against the live database: it contains the captured production data and is intended for recovery into an empty database. Recheck Cloudflare bindings and secrets separately; they are not in this handoff.

The backend source is the versioned source retained from the deployment, accompanied by successful live health/API checks. Cloudflare's deployment ID at capture is recorded in `manifest.json`; use Cloudflare's deployment history to roll back the published site itself.
