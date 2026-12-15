# Being Sevak Charitable Trust — website and admin

React 19 + Vite client, a Node API that ships as one Vercel function, Neon Postgres, and Neon Realtime for live admin data.

## Structure

```
client/                 React application (the only physical npm install)
  src/                  public pages, components, and the /admin UI
  public/               static assets, CSS, PDFs
  index.html
  vite.config.js
  package.json
  package-lock.json
server/                 all backend code
  api/                  route handlers
  db/                   schema, migrations, seed
  lib/                  db, auth, http, audit, password, realtime, validation
  scripts/              local API server, realtime proof
  router.js             one dispatcher shared by Vercel and local dev
  drizzle.config.js
api/index.js            the only file Vercel sees; forwards every /api/* rewrite to server/router.js
scripts/                repo tooling (node_modules link)
docs/                   project notes
neon.ts                 Neon project configuration
vercel.json             install, build, output
```

There is exactly one physical `node_modules`, in `client/`, for local development. A root junction points at it so `server/`, `db` scripts and Drizzle resolve the same packages without a second install. On Vercel, the root server dependencies (`drizzle-orm`, `@neondatabase/serverless`, `cloudinary`, `@neon/realtime`, `ws`, `zod`) are installed into a real root `node_modules` so the serverless function bundle includes them.

## First run

```bash
npm run setup          # installs client dependencies and creates the link
# copy .env.example to .env.local and fill in the values
npm run dev            # Vite on http://localhost:5180, API on :3001
```

The admin is at **http://localhost:5180/admin**. It is not linked from the public site and carries `noindex`.

## Commands

| Command | Description |
| --- | --- |
| `npm run setup` | Install client dependencies and link `node_modules` |
| `npm run dev` | Vite + local API server |
| `npm run build` | Production build to `client/dist` |
| `npm run lint` | Oxlint in `client/` |
| `npm run db:generate` | Generate a Drizzle migration |
| `npm run db:push` | Apply the schema to the linked Neon branch |
| `npm run db:seed` | Create the admin account and settings row |
| `npm run db:import` | Import the current site content into `pages` (idempotent) |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run realtime:proof` | Subscribe to the notice board, insert a row, prove delivery |

## Content import and editors

`npm run db:import` creates the Home page and the eight mission pages from the current site data. Re-running it keeps existing rows; pass `--force` (`node server/db/import-site.mjs --force`) to overwrite them with the bundled defaults.

The admin has:

- **Dashboard** — published sections, media uploads, last publish, recent changes and a page grid.
- **Home** — 18 editable sections (hero, about, ticker, appeals, stories, celebrity notes, metro, partners, stats, testimonials, updates, projects, newsletter).
- **Missions** — hero, stat strip, about, feature cards, gallery and donate copy, using the existing mission template.
- **About** and **Mission / Vision** — full page editors.
- **Pages** — every imported record; mission rows open the mission editor.
- **Activity** — the real audit trail of page, media and account changes.
- **Version history** — every save keeps the previous snapshot; load any earlier version into the editor and publish it again when ready.

Every editor has a sticky **live preview** with desktop, tablet and mobile sizes. The preview is built from the unsaved draft, so it reflects edits before you publish. Saving clears the content cache, tells open public tabs to refetch, and the live page shows the update on refresh. Leaving a page with unsaved edits asks for confirmation.

New uploads go to Cloudinary; images are resized to 1600px and converted to WebP in the browser first, and files are limited to 2.5 MB. The `media` table stores the Cloudinary URL and public id. Imported pages without a section editor remain linked and are shown as read-only in the studio.

## Images on Cloudinary

Add the Cloudinary credentials to `.env.local` (or set a single `CLOUDINARY_URL`):

```bash
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_FOLDER=Beingsevak
```

Folder names in Cloudinary are case-sensitive; change `CLOUDINARY_FOLDER` if your folder is named differently.

Then run the one-time migration:

```bash
npm run images:cloudinary
```

This:

- uploads every image under `client/public` into the **Beingsevak** Cloudinary folder (subfolders preserved),
- resizes each image to a maximum of **1920px** and converts it to **WebP at quality 80** before upload (SVG and GIF are kept as-is),
- writes `server/cloudinary-map.json`,
- rewrites image paths in the client code and CSS,
- rewrites the JSON stored in `pages`, `settings` and `media`.

The original files stay in place as a backup. Delete them after verifying the Cloudinary images.

Useful parts:

| Command | Description |
| --- | --- |
| `npm run images:migrate` | Upload images (`--dry-run` to list, `--force` to re-upload, `--no-compress` to skip WebP conversion) |
| `npm run images:rewrite` | Rewrite image paths in client code and CSS |
| `npm run images:rewrite-db` | Rewrite image paths inside Neon page/settings JSON |


## Database

The schema lives in `server/db/schema.js`; migrations are in `server/db/migrations/`. `npm run db:push` reads `DATABASE_URL` from `.env.local`.

The admin account is seeded from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` and stored with scrypt hashing. Run `node server/db/seed.mjs --reset` to reset its password.

## Realtime

`neon.ts` enables Realtime on the linked branch and lists the allowed browser origins. After changing it:

```bash
neon deploy -y
neon env pull --service postgres --service realtime
```

The proof script subscribes with the server SDK, inserts a notice, and exits when the change arrives:

```bash
npm run realtime:proof
```

In the browser, the admin Overview uses `useLiveQuery` with a sealed query served by `POST /api/admin/realtime/notices`. Only `NEON_REALTIME_URL` is exposed to Vite; `NEON_REALTIME_SECRET` stays server-side.

## Deploy

**Vercel:** install `npm ci --omit=dev --no-audit --no-fund && npm --prefix client ci --include=dev --no-audit --no-fund`, build `npm --prefix client run build`, output `client/dist`. The root install must run before the client install so it cannot clear a cached root `node_modules` link into the client. `vercel.json` routes `/api/*` to `api/index.js` and excludes the API namespace from the SPA fallback. Add `DATABASE_URL`, `AUTH_SECRET`, `NEON_REALTIME_URL`, `NEON_REALTIME_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (or `CLOUDINARY_URL`) to the project.

**GitHub Action:** `.github/workflows/deploy-being.yml` builds the client and rsyncs `client/dist/` to the EC2 host. That uploads the static site only — `/api/*` needs the Vercel deployment or a Node process on the same host, and the domain must point at whichever one serves both.
