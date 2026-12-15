import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
  deliveryUrl,
  isCloudinaryConfigured,
  uploadBuffer,
} from '../lib/cloudinary.js';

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

if (!isCloudinaryConfigured()) {
  console.error(`
Cloudinary is not configured.

Add these to .env.local (or set CLOUDINARY_URL):

  CLOUDINARY_CLOUD_NAME=
  CLOUDINARY_API_KEY=
  CLOUDINARY_API_SECRET=

Then run: npm run images:migrate
`);
  process.exit(1);
}

const force = process.argv.includes('--force');
const dryRun = process.argv.includes('--dry-run');
const publicDir = path.join(root, 'client', 'public');
const mapFile = path.join(here, '..', 'cloudinary-map.json');
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.avif']);
const CONCURRENCY = 4;
const folder = (process.env.CLOUDINARY_FOLDER || 'Beingsevak').replace(/^\/+|\/+$/g, '');
const compressEnabled = !process.argv.includes('--no-compress');
const SKIP_FILES = new Set(['icons.svg']);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function safeSegment(value) {
  return (
    value
      .normalize('NFKD')
      .replace(/[^\w.-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^[-.]+|[-.]+$/g, '') || 'file'
  );
}

function publicIdFor(relativePath) {
  const withoutExt = relativePath.replace(/\.[^.]+$/, '');
  return `${folder}/${withoutExt
    .split('/')
    .map(safeSegment)
    .join('/')}`;
}

function shortHash(value) {
  return createHash('sha1').update(value).digest('hex').slice(0, 6);
}

async function compressImage(buffer, extension) {
  if (!compressEnabled || extension === '.svg' || extension === '.gif') return buffer;

  try {
    const output = await sharp(buffer, { failOn: 'none' })
      .rotate()
      .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toBuffer();

    return output.length < buffer.length ? output : buffer;
  } catch (error) {
    console.warn(`  compress failed (${extension}): ${error.message}`);
    return buffer;
  }
}

const files = walk(publicDir)
  .map((full) => ({
    full,
    relative: path.relative(publicDir, full).split(path.sep).join('/'),
  }))
  .filter(({ relative }) => IMAGE_EXT.has(path.extname(relative).toLowerCase()));

if (dryRun) {
  console.log(
    `${files.length} images would be uploaded to Cloudinary folder "${folder}" from client/public.`,
  );
  console.log(
    compressEnabled ? 'Images will be resized to 1920px and converted to WebP.' : 'Compression is off.',
  );
  for (const file of files.slice(0, 10)) console.log(`  ${file.relative}`);
  if (files.length > 10) console.log(`  …and ${files.length - 10} more`);
  process.exit(0);
}

let map = {};
if (fs.existsSync(mapFile)) {
  try {
    map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
  } catch {
    map = {};
  }
}

const usedIds = new Set(Object.values(map).map((entry) => entry.publicId).filter(Boolean));
const pending = [];
let uploaded = 0;
let skipped = 0;
let sourceBytes = 0;
let uploadedBytes = 0;
const failed = [];

for (const file of files) {
  if (SKIP_FILES.has(file.relative)) {
    skipped += 1;
    continue;
  }

  if (map[file.relative] && !force) {
    skipped += 1;
    continue;
  }

  // Empty placeholders (for example icons.svg) cannot be uploaded.
  if (fs.statSync(file.full).size === 0) {
    skipped += 1;
    continue;
  }

  pending.push(file);
}

console.log(
  `Cloudinary migration: ${files.length} images · ${skipped} already in map · ${pending.length} to upload · folder "${folder}".`,
);

if (!pending.length) {
  console.log('Nothing to upload.');
  process.exit(0);
}

fs.mkdirSync(path.dirname(mapFile), { recursive: true });
const saveMap = () => {
  fs.writeFileSync(mapFile, `${JSON.stringify(map, null, 2)}\n`);
};

let cursor = 0;
let completed = 0;

async function worker() {
  while (cursor < pending.length) {
    const file = pending[cursor];
    cursor += 1;

    const extension = path.extname(file.relative).toLowerCase();
    let publicId = publicIdFor(file.relative);
    if (usedIds.has(publicId)) {
      publicId = `${publicId}-${shortHash(file.relative)}`;
    }
    usedIds.add(publicId);

    try {
      const original = fs.readFileSync(file.full);
      const buffer = await compressImage(original, extension);
      sourceBytes += original.length;

      const result = await uploadBuffer(buffer, {
        publicId,
        resourceType: 'image',
        overwrite: true,
      });

      uploadedBytes += result.bytes || buffer.length;

      map[file.relative] = {
        url: deliveryUrl(result, { animated: extension === '.gif' }),
        publicId: result.public_id,
        format: result.format,
        width: result.width || null,
        height: result.height || null,
        bytes: result.bytes || buffer.length,
        resourceType: 'image',
      };

      uploaded += 1;
      completed += 1;

      if (completed % 10 === 0) saveMap();
      if (completed % 15 === 0 || completed === pending.length) {
        console.log(`  uploaded ${completed}/${pending.length}`);
      }
    } catch (error) {
      completed += 1;
      failed.push({ file: file.relative, error: error?.message || String(error) });
      console.error(`  FAILED ${file.relative}: ${error?.message || error}`);
    }
  }
}

(async () => {
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  saveMap();

  console.log(`
Cloudinary migration complete.
  folder:   ${folder}
  uploaded: ${uploaded}
  skipped:  ${skipped}
  failed:   ${failed.length}
  source:   ${(sourceBytes / 1024 / 1024).toFixed(1)} MB
  stored:   ${(uploadedBytes / 1024 / 1024).toFixed(1)} MB
  map:      server/cloudinary-map.json
`);

  if (failed.length) {
    console.error('Failures:');
    for (const item of failed) console.error(`  ${item.file}: ${item.error}`);
    process.exit(1);
  }
})();
