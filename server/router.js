import content from './api/content.js';
import health from './api/health.js';
import login from './api/admin/login.js';
import logout from './api/admin/logout.js';
import me from './api/admin/me.js';
import password from './api/admin/password.js';
import overview from './api/admin/overview.js';
import activity from './api/admin/activity.js';
import settings from './api/admin/settings.js';
import upload from './api/admin/upload.js';
import notices from './api/admin/notices.js';
import realtimeNotices from './api/admin/realtime/notices.js';
import pages from './api/admin/pages/index.js';
import page from './api/admin/pages/[id].js';
import media from './api/admin/media/index.js';
import mediaItem from './api/admin/media/[id].js';
import publicMedia from './api/media/[id].js';
import { send } from './lib/http.js';

/**
 * One dispatcher for both environments:
 * - Vercel: api/index.js forwards every /api/* request (via vercel.json rewrite) here.
 * - Local dev: server/scripts/dev-api.mjs mounts this on port 3001.
 */
const routes = [
  [/^\/api\/content\/?$/, content],
  [/^\/api\/health\/?$/, health],
  [/^\/api\/admin\/login\/?$/, login],
  [/^\/api\/admin\/logout\/?$/, logout],
  [/^\/api\/admin\/me\/?$/, me],
  [/^\/api\/admin\/password\/?$/, password],
  [/^\/api\/admin\/overview\/?$/, overview],
  [/^\/api\/admin\/activity\/?$/, activity],
  [/^\/api\/admin\/settings\/?$/, settings],
  [/^\/api\/admin\/upload\/?$/, upload],
  [/^\/api\/admin\/notices\/?$/, notices],
  [/^\/api\/admin\/realtime\/notices\/?$/, realtimeNotices],
  [/^\/api\/admin\/pages\/?$/, pages],
  [/^\/api\/admin\/pages\/([^/]+)\/?$/, page, 'id'],
  [/^\/api\/admin\/media\/?$/, media],
  [/^\/api\/admin\/media\/([^/]+)\/?$/, mediaItem, 'id'],
  [/^\/api\/media\/([^/]+)\/?$/, publicMedia, 'id'],
];

function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      resolve(undefined);
      return;
    }

    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 6 * 1024 * 1024) {
        reject(new Error('The request body is too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

export async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  let matched = null;
  for (const [pattern, handler, param] of routes) {
    const values = pattern.exec(url.pathname);
    if (values) {
      matched = { handler, param, values };
      break;
    }
  }

  if (!matched) {
    send(res, 404, { error: 'Not found.' });
    return;
  }

  req.query = Object.fromEntries(url.searchParams.entries());
  if (matched.param) {
    req.query[matched.param] = decodeURIComponent(matched.values[1] || '');
  }

  try {
    req.body = await readBody(req);
    await matched.handler(req, res);
  } catch (error) {
    console.error('[api]', error);
    if (!res.writableEnded) {
      send(res, 500, { error: 'The API could not handle this request.' });
    }
  }
}
