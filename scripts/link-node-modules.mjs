import {
  existsSync,
  lstatSync,
  readdirSync,
  realpathSync,
  rmSync,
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
// Vercel may pre-populate a real root node_modules before the install command
// runs. --replace lets the Vercel install command swap that folder for the
// single client/ install link. Local runs still refuse to touch a real folder.
const replace = process.argv.includes('--replace');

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
    try {
      if (realpathSync(link) === realpathSync(target)) {
        console.log('[setup] node_modules is already linked to client/node_modules.');
        process.exit(0);
      }
    } catch {
      // Broken link; replace it below.
    }

    if (!replace) {
      if (soft) {
        console.log('[setup] Leaving the existing root node_modules link in place.');
        process.exit(0);
      }
      console.error(
        '[setup] A different node_modules link exists at the repo root. Remove it, then run this again.',
      );
      process.exit(1);
    }

    rmSync(link, { recursive: true, force: true });
  } else if (stat.isDirectory() && readdirSync(link).length === 0) {
    rmSync(link, { recursive: true, force: true });
  } else if (replace) {
    rmSync(link, { recursive: true, force: true });
  } else if (soft) {
    console.log('[setup] Keeping the existing root node_modules folder (soft mode).');
    process.exit(0);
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
