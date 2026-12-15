import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const mapFile = path.join(here, '..', 'cloudinary-map.json');

if (!fs.existsSync(mapFile)) {
  console.error('server/cloudinary-map.json is missing. Run `npm run images:migrate` first.');
  process.exit(1);
}

const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
const pairs = [];

for (const [relative, entry] of Object.entries(map)) {
  if (!entry?.url) continue;

  const encoded = relative.split('/').map(encodeURIComponent).join('/');
  const variants = new Set([
    `/${relative}`,
    relative,
    `../${relative}`,
    `./${relative}`,
    `/${encoded}`,
    encoded,
    `../${encoded}`,
  ]);

  for (const variant of variants) pairs.push([variant, entry.url]);
}

pairs.sort((a, b) => b[0].length - a[0].length);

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

let changedFiles = 0;
let replacements = 0;
const remaining = [];

for (const file of files) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) continue;

  let source = fs.readFileSync(file, 'utf8');
  const original = source;
  let fileReplacements = 0;
  let tokenIndex = 0;
  const tokens = new Map();

  // Replace with placeholders first, so a Cloudinary URL inserted by one pair
  // cannot be matched again by a shorter path pair.
  for (const [from, to] of pairs) {
    if (!source.includes(from)) continue;
    const parts = source.split(from);
    const count = parts.length - 1;
    if (!count) continue;
    const token = `__CLD_${tokenIndex}__`;
    tokenIndex += 1;
    tokens.set(token, to);
    source = parts.join(token);
    fileReplacements += count;
  }

  for (const [token, to] of tokens) {
    source = source.split(token).join(to);
  }

  if (source !== original) {
    fs.writeFileSync(file, source);
    changedFiles += 1;
    replacements += fileReplacements;
    console.log(`updated ${path.relative(root, file)} (${fileReplacements})`);
  }

  if (/(["'(\s]\/images\/|["'(\s]images\/|latesUpdates\/|BSCT Trust Document\/booklet)/.test(source)) {
    remaining.push(path.relative(root, file));
  }
}

console.log(`
Cloudinary URL rewrite complete.
  files changed: ${changedFiles}
  replacements:  ${replacements}
  map entries:   ${Object.keys(map).length}
`);

if (remaining.length) {
  console.log('Local image references still present (check these):');
  for (const file of remaining.slice(0, 30)) console.log(`  ${file}`);
  if (remaining.length > 30) console.log(`  …and ${remaining.length - 30} more`);
}
