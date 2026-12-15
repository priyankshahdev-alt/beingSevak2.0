import {
  existsSync,
  lstatSync,
  readdirSync,
  rmdirSync,
  symlinkSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * One physical install, in client/. Node and Vercel resolve root imports
 * (api/, server/, db/) through this link instead of a second copy.
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = path.join(root, 'client', 'node_modules');
const link = path.join(root, 'node_modules');
const soft = process.argv.includes('--soft');

if (!existsSync(target)) {
  if (soft) {
    console.log('[setup] client/node_modules is not installed yet. Run: npm run setup');
    process.exit(0);
  }
  console.error('[setup] client/node_modules is missing. Run: npm run setup');
  process.exit(1);
}

if (existsSync(link)) {
  const stat = lstatSync(link);

  if (stat.isSymbolicLink()) {
    console.log('[setup] node_modules is already linked to client/node_modules.');
    process.exit(0);
  }

  if (stat.isDirectory() && readdirSync(link).length === 0) {
    rmdirSync(link);
  } else {
    console.error(
      '[setup] A real node_modules folder exists at the repo root. Move it into client/ or remove it, then run this again.',
    );
    process.exit(1);
  }
}

symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir');
console.log(
  `[setup] Linked node_modules -> client/node_modules (${process.platform === 'win32' ? 'junction' : 'symlink'}).`,
);
