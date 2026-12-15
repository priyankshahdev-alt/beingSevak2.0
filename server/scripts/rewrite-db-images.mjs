import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const mapFile = path.join(here, '..', 'cloudinary-map.json');

for (const file of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, file));
    break;
  } catch {
    // Try the next file.
  }
}

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing in .env.local.');
  process.exit(1);
}

if (!fs.existsSync(mapFile)) {
  console.error('server/cloudinary-map.json is missing. Run `npm run images:migrate` first.');
  process.exit(1);
}

const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
const pairs = [];

for (const [relative, entry] of Object.entries(map)) {
  if (!entry?.url) continue;

  const encoded = relative.split('/').map(encodeURIComponent).join('/');
  for (const variant of new Set([`/${relative}`, relative, `/${encoded}`, encoded])) {
    pairs.push([variant, entry.url]);
  }
}

pairs.sort((a, b) => b[0].length - a[0].length);

function replaceAll(value) {
  let text = value;
  let tokenIndex = 0;
  const tokens = new Map();

  for (const [from, to] of pairs) {
    if (!text.includes(from)) continue;
    const token = `__CLD_${tokenIndex}__`;
    tokenIndex += 1;
    tokens.set(token, to);
    text = text.split(from).join(token);
  }

  for (const [token, to] of tokens) {
    text = text.split(token).join(to);
  }

  return text;
}

const sql = neon(process.env.DATABASE_URL);

const pages = await sql`select id, data from pages`;
let pagesChanged = 0;

for (const page of pages) {
  const before = JSON.stringify(page.data);
  const after = replaceAll(before);
  if (after === before) continue;

  await sql`
    update pages
       set data = ${after}::jsonb,
           version = version + 1,
           updated_at = now()
     where id = ${page.id}
  `;
  pagesChanged += 1;
}

const settingsRows = await sql`select id, data from settings`;
let settingsChanged = 0;

for (const row of settingsRows) {
  const before = JSON.stringify(row.data);
  const after = replaceAll(before);
  if (after === before) continue;

  await sql`
    update settings
       set data = ${after}::jsonb,
           updated_at = now()
     where id = ${row.id}
  `;
  settingsChanged += 1;
}

const mediaRows = await sql`select id, url from media`;
let mediaChanged = 0;

for (const row of mediaRows) {
  if (!row.url) continue;
  const after = replaceAll(row.url);
  if (after === row.url) continue;

  await sql`update media set url = ${after} where id = ${row.id}`;
  mediaChanged += 1;
}

console.log(`
Cloudinary database rewrite complete.
  pages updated:    ${pagesChanged}
  settings updated: ${settingsChanged}
  media updated:    ${mediaChanged}
`);
