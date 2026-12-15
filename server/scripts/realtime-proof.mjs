import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';
import { createRealtime, rawSql } from '@neon/realtime/server';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
for (const file of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, file));
    break;
  } catch {
    // Try the next file.
  }
}

const realtimeUrl = (process.env.NEON_REALTIME_URL || '').trim();
const secret = (process.env.NEON_REALTIME_SECRET || '').trim();
const databaseUrl = (process.env.DATABASE_URL || '').trim();

if (!realtimeUrl || !secret || !databaseUrl) {
  console.error(
    '[proof] Missing NEON_REALTIME_URL, NEON_REALTIME_SECRET or DATABASE_URL. Run: neon env pull --service postgres --service realtime',
  );
  process.exit(1);
}

const database = decodeURIComponent(new URL(databaseUrl).pathname.replace(/^\/+/, ''));
const realtime = createRealtime({ url: realtimeUrl, secret, db: database, debugMode: true });
const sql = neon(databaseUrl);

const query = rawSql(
  `SELECT id, title, body, created_at FROM notices ORDER BY created_at DESC, id DESC LIMIT 50`,
);

console.log(`[proof] subscribing to notices on database "${database}"`);
const subscription = await realtime.subscribe(query);

let insertedId = null;
let settled = false;

const waitForInsert = new Promise((resolve, reject) => {
  const timer = setTimeout(() => {
    if (settled) return;
    settled = true;
    reject(new Error('Timed out after 20s waiting for the live insert.'));
  }, 20_000);

  subscription.onStateChange((state) => {
    console.log(`[proof] subscription state: ${state.status}`);
    if (state.status === 'error' && !settled) {
      settled = true;
      clearTimeout(timer);
      reject(new Error(state.error?.message || 'Subscription failed.'));
    }
  });

  subscription.onChange(async (snapshot) => {
    if (snapshot.status !== 'live' || settled) return;

    if (!insertedId) {
      const initialRows = snapshot.data ?? [];
      console.log(`[proof] initial result: ${initialRows.length} row(s)`);

      insertedId = crypto.randomUUID();
      const title = `Live proof ${new Date().toISOString().slice(11, 19)}`;

      await sql`
        insert into notices (id, title, body)
        values (${insertedId}, ${title}, ${'Inserted while the subscriber was connected.'})
      `;

      console.log(`[proof] inserted row ${insertedId} ("${title}")`);
      return;
    }

    const received = (snapshot.data ?? []).find((row) => row.id === insertedId);
    if (received && !settled) {
      settled = true;
      clearTimeout(timer);
      console.log(
        `[proof] subscriber received the new row: ${JSON.stringify({
          id: received.id,
          title: received.title,
          created_at: received.created_at,
        })}`,
      );
      resolve();
    }
  });
});

try {
  await waitForInsert;
  console.log('[proof] PASS: live query delivered the committed insert.');
} finally {
  subscription.unsubscribe();
  realtime.close();
}
