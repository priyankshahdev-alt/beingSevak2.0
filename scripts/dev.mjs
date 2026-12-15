import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const isWindows = process.platform === 'win32';

let vite = null;
let shuttingDown = false;

const api = spawn(process.execPath, ['server/scripts/dev-api.mjs'], { stdio: 'inherit' });

function killTree(child) {
  if (!child || child.exitCode !== null) return;
  if (isWindows) {
    spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    child.kill('SIGTERM');
  }
}

function stop(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  killTree(vite);
  killTree(api);
  process.exit(code);
}

async function waitForApi() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (api.exitCode !== null) return false;
    try {
      const response = await fetch('http://127.0.0.1:3001/api/health');
      if (response.ok) return true;
    } catch {
      // not ready yet
    }
    await sleep(300);
  }
  return false;
}

const ready = await waitForApi();

if (!ready) {
  console.error(
    '\n[dev] The admin API did not start. Fix the error above, then run `npm run dev` again.\n',
  );
  stop(1);
}

console.log('[dev] API ready. Starting Vite…');

vite = isWindows
  ? spawn(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', 'npm --prefix client run dev'], {
      stdio: 'inherit',
    })
  : spawn('npm', ['--prefix', 'client', 'run', 'dev'], { stdio: 'inherit' });

api.on('exit', (code) => {
  if (!shuttingDown) {
    console.error('\n[dev] The API stopped. Run `npm run dev` again.\n');
    stop(code || 1);
  }
});

vite.on('exit', (code) => stop(code || 0));

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
