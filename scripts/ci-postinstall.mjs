import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clientModules = path.join(root, 'client', 'node_modules');

// The deploy workflow runs `npm ci` at the repository root. On GitHub Actions
// that installs nothing because the real dependencies live in client/, so
// install the client workspace before linking node_modules.
if (process.env.GITHUB_ACTIONS === 'true' && !existsSync(clientModules)) {
  console.log('[setup] CI: installing client dependencies...');
  execFileSync('npm', ['--prefix', 'client', 'ci'], {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
}

execFileSync(process.execPath, ['scripts/link-node-modules.mjs', '--soft'], {
  cwd: root,
  stdio: 'inherit',
});
