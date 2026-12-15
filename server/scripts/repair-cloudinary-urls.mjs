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

const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
const v3Url = map['images/opt/v3.webp']?.url || '';
const kitUrl = map['images/opt/stationarykit.webp']?.url || '';

const manual = [
  ['/images/opt/V3.webp', v3Url],
  ['images/opt/V3.webp', v3Url],
  ['/images/KIT 1.png', kitUrl],
].filter(([, to]) => Boolean(to));

// URL characters only (including the comma in f_auto,q_auto). This cannot
// span quotes, backticks, braces, spaces or other code delimiters.
const DOUBLE =
  /https:\/\/res\.cloudinary\.com\/[A-Za-z0-9:/_.%~,-]*?\/Beingsevak\/?(?=https:\/\/res\.cloudinary\.com)/g;

function repairText(value) {
  let text = value;

  for (let pass = 0; pass < 5; pass += 1) {
    const before = text;
    text = text.replace(DOUBLE, '');
    if (text === before) break;
  }

  for (const [from, to] of manual) {
    text = text.split(from).join(to);
  }

  for (let pass = 0; pass < 5; pass += 1) {
    const before = text;
    text = text.replace(DOUBLE, '');
    if (text === before) break;
  }

  return text;
}

function walk(dir, extensions) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full, extensions);
    return extensions.has(path.extname(entry.name).toLowerCase()) ? [full] : [];
  });
}

const codeExtensions = new Set(['.js', '.jsx', '.ts', '.tsx', '.css']);
const markupExtensions = new Set(['.html', '.js']);

const files = new Set([
  ...walk(path.join(root, 'client', 'src'), codeExtensions),
  ...walk(path.join(root, 'client', 'public', 'css'), codeExtensions),
  ...walk(path.join(root, 'client', 'public', 'js'), markupExtensions),
  ...walk(path.join(root, 'client', 'public', 'payment'), markupExtensions),
  ...walk(path.join(root, 'client', 'public', 'donations'), markupExtensions),
  ...walk(path.join(root, 'client', 'public'), markupExtensions),
  path.join(root, 'client', 'index.html'),
]);

let codeFiles = 0;
let codeFixes = 0;

for (const file of files) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) continue;

  const source = fs.readFileSync(file, 'utf8');
  const fixed = repairText(source);
  if (fixed === source) continue;

  fs.writeFileSync(file, fixed);
  codeFiles += 1;
  codeFixes += 1;
  console.log(`repaired ${path.relative(root, file)}`);
}

const sql = neon(process.env.DATABASE_URL);
const pages = await sql`select id, data from pages`;
let dbPages = 0;

for (const page of pages) {
  const before = JSON.stringify(page.data);
  const after = repairText(before);
  if (after === before) continue;

  await sql`
    update pages
       set data = ${after}::jsonb,
           version = version + 1,
           updated_at = now()
     where id = ${page.id}
  `;
  dbPages += 1;
}

const settingsRows = await sql`select id, data from settings`;
let dbSettings = 0;

for (const row of settingsRows) {
  const before = JSON.stringify(row.data);
  const after = repairText(before);
  if (after === before) continue;

  await sql`
    update settings
       set data = ${after}::jsonb,
           updated_at = now()
     where id = ${row.id}
  `;
  dbSettings += 1;
}

console.log(`
Repair complete.
  code files: ${codeFiles}
  pages:      ${dbPages}
  settings:   ${dbSettings}
`);
