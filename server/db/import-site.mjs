import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';
import { HOME_DEFAULTS } from '../../client/src/content/homeDefaults.js';
import { ABOUT_DEFAULTS, MISSION_VISION_DEFAULTS } from '../../client/src/content/pageDefaults.js';
import { MISSION_PAGES } from '../../client/src/data/missionPages.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
for (const file of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, file));
    break;
  } catch {
    // Try the next file.
  }
}

const url = (process.env.DATABASE_URL || '').trim();
if (!url) {
  console.error('\nDATABASE_URL is empty. Add it to .env.local first.\n');
  process.exit(1);
}

const force = process.argv.includes('--force');
const sql = neon(url);

const MISSIONS = [
  { key: 'annapurna', slug: 'mission-annapurna', path: '/mission-annapurna' },
  { key: 'vidhya', slug: 'mission-vidhya', path: '/mission-vidhya' },
  { key: 'aurat', slug: 'mission-aurat', path: '/mission-aurat' },
  { key: 'bezubaan', slug: 'mission-bezubaan', path: '/mission-bezubaan' },
  { key: 'atmanirbhar', slug: 'mission-atmanirbhar', path: '/mission-atmanirbhar' },
  { key: 'arogya', slug: 'mission-wellness', path: '/mission-wellness' },
  { key: 'ecoWarriors', slug: 'mission-eco', path: '/mission-eco' },
  { key: 'beach', slug: 'mission-beach', path: '/mission-beach' },
];

async function upsert({ kind, slug, pagePath, title, data, sortOrder }) {
  const payload = JSON.stringify(data);

  if (force) {
    await sql`
      insert into pages (kind, slug, path, title, data, status, sort_order)
      values (${kind}, ${slug}, ${pagePath}, ${title}, ${payload}::jsonb, 'published', ${sortOrder})
      on conflict (slug) do update
        set kind = excluded.kind,
            path = excluded.path,
            title = excluded.title,
            data = excluded.data,
            status = 'published',
            sort_order = excluded.sort_order,
            version = pages.version + 1,
            updated_at = now()
    `;
    return 'updated';
  }

  const inserted = await sql`
    insert into pages (kind, slug, path, title, data, status, sort_order)
    values (${kind}, ${slug}, ${pagePath}, ${title}, ${payload}::jsonb, 'published', ${sortOrder})
    on conflict (slug) do nothing
    returning id
  `;

  return inserted.length ? 'created' : 'kept';
}

const results = [];

results.push({
  slug: 'home',
  result: await upsert({
    kind: 'home',
    slug: 'home',
    pagePath: '/',
    title: 'Home',
    data: HOME_DEFAULTS,
    sortOrder: 0,
  }),
});

for (const page of [
  { slug: 'about', path: '/about', title: 'About', data: ABOUT_DEFAULTS, sortOrder: 1 },
  {
    slug: 'mission-vision',
    path: '/mission-vision',
    title: 'Mission / Vision',
    data: MISSION_VISION_DEFAULTS,
    sortOrder: 2,
  },
]) {
  results.push({
    slug: page.slug,
    result: await upsert({
      kind: 'static',
      slug: page.slug,
      pagePath: page.path,
      title: page.title,
      data: page.data,
      sortOrder: page.sortOrder,
    }),
  });
}

for (const [index, mission] of MISSIONS.entries()) {  const page = MISSION_PAGES[mission.key];
  if (!page) continue;

  results.push({
    slug: mission.slug,
    result: await upsert({
      kind: 'mission',
      slug: mission.slug,
      pagePath: mission.path,
      title: page.name || mission.slug,
      data: { ...page, missionKey: mission.key },
      sortOrder: index + 10,
    }),
  });
}

for (const row of results) {
  console.log(`${row.result.padEnd(8)} ${row.slug}`);
}

const [{ total }] = await sql`select count(*)::int as total from pages`;
console.log(`\nPages in database: ${total}${force ? ' (forced overwrite)' : ''}.`);
