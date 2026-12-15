import { setTimeout as sleep } from 'node:timers/promises';
import { v2 as cloudinary } from 'cloudinary';

process.loadEnvFile('.env.local');
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const ROOT = (process.env.CLOUDINARY_FOLDER || 'Beingsevak').replace(/^\/+|\/+$/g, '');
const CONCURRENCY = 4;

function messageOf(error) {
  const inner = error?.error;
  return inner?.message || error?.message || JSON.stringify(error);
}

function isRateLimited(error) {
  const code = error?.error?.http_code || error?.http_code;
  return code === 420 || code === 429 || /rate limit/i.test(messageOf(error));
}

function nextHourDelay() {
  const now = new Date();
  const next = new Date(now);
  next.setUTCMinutes(0, 0, 0);
  next.setUTCHours(next.getUTCHours() + 1);
  return next.getTime() - now.getTime() + 15_000;
}

async function withRateLimitWait(run, label) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      return await run();
    } catch (error) {
      if (!isRateLimited(error)) throw error;
      const wait = nextHourDelay();
      console.log(
        `${label}: Cloudinary rate limit reached. Waiting ${Math.ceil(wait / 60000)} min for the next window…`,
      );
      await sleep(wait);
    }
  }
  throw new Error(`${label}: still rate limited after waiting.`);
}

async function listAll() {
  const out = [];
  let cursor;
  do {
    const page = await withRateLimitWait(
      () =>
        cloudinary.api.resources({
          type: 'upload',
          prefix: `${ROOT}/`,
          max_results: 500,
          next_cursor: cursor,
        }),
      'list',
    );
    out.push(...page.resources);
    cursor = page.next_cursor;
  } while (cursor);
  return out;
}

async function moveToRoot(publicId) {
  try {
    await withRateLimitWait(
      () => cloudinary.api.update(publicId, { asset_folder: ROOT }),
      publicId,
    );
    return true;
  } catch (error) {
    console.error(`  FAILED ${publicId}: ${messageOf(error)}`);
    return false;
  }
}

const assets = await listAll();
const pending = assets.filter((asset) => asset.asset_folder !== ROOT);
console.log(
  `assets under ${ROOT}/: ${assets.length} · already in folder: ${assets.length - pending.length} · to update: ${pending.length}`,
);

let cursor = 0;
let done = 0;
let failed = 0;

async function worker() {
  while (cursor < pending.length) {
    const asset = pending[cursor];
    cursor += 1;
    if (await moveToRoot(asset.public_id)) done += 1;
    else failed += 1;
    if ((done + failed) % 100 === 0 || done + failed === pending.length) {
      console.log(`  processed ${done + failed}/${pending.length}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const summary = await withRateLimitWait(
  () => cloudinary.api.resources_by_asset_folder(ROOT, { max_results: 1 }),
  'verify',
);
console.log(`updated: ${done} · failed: ${failed}`);
console.log(`total now in asset_folder ${ROOT}: ${summary.total_count}`);
