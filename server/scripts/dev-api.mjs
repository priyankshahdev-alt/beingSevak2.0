import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// local API server; Vite proxies /api here. On Vercel the same router is used.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
for (const file of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, file));
    break;
  } catch {
    // Try the next file.
  }
}

// Imported after the env exists, because server/lib/db.js reads DATABASE_URL
// when its module is evaluated.
const { handle } = await import('../router.js');

const PORT = Number(process.env.API_PORT || 3001);

const server = http.createServer(async (req, res) => {
  try {
    await handle(req, res);
  } catch (error) {
    console.error('[dev-api]', error);
    if (!res.writableEnded) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'The local API failed. Check the terminal.' }));
    }
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[api] http://127.0.0.1:${PORT}`);
  if (!(process.env.DATABASE_URL || '').trim()) {
    console.warn('[api] DATABASE_URL is empty. Add it to .env.local to use the admin.');
  }
});
