import {
  copyFileSync,
  existsSync,
  linkSync,
  mkdirSync,
  readdirSync,
  readlinkSync,
  rmSync,
  symlinkSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'client', 'dist');
const target = path.join(root, 'dist');

if (!existsSync(source)) {
  console.error('[build] client/dist is missing. Build the client first.');
  process.exit(1);
}

function mirror(from, to) {
  mkdirSync(to, { recursive: true });

  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);

    if (entry.isDirectory()) {
      mirror(src, dest);
    } else if (entry.isSymbolicLink()) {
      try {
        symlinkSync(readlinkSync(src), dest);
      } catch {
        copyFileSync(src, dest);
      }
    } else {
      try {
        // Hard links keep the root dist/ copy nearly free on disk.
        linkSync(src, dest);
      } catch {
        copyFileSync(src, dest);
      }
    }
  }
}

rmSync(target, { recursive: true, force: true });
mirror(source, target);
console.log('[build] Mirrored client/dist -> dist for the deploy workflow.');
