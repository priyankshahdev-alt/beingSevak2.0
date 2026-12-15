import { handle } from '../server/router.js';

function createNodeRequest(request, body) {
  const url = new URL(request.url);
  const headers = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });
  if (!headers.host) headers.host = url.host;

  const req = {
    method: request.method,
    url: `${url.pathname}${url.search}`,
    headers,
    socket: { remoteAddress: headers['x-forwarded-for']?.split(',')[0]?.trim() || '' },
    on(event, callback) {
      if (event === 'data' && body.length) callback(body);
      if (event === 'end') callback();
      return req;
    },
    once(event, callback) {
      return req.on(event, callback);
    },
  };

  return req;
}

function createNodeResponse() {
  let body = '';
  const headers = new Headers();

  const res = {
    statusCode: 200,
    writableEnded: false,
    setHeader(name, value) {
      const lower = String(name).toLowerCase();
      if (Array.isArray(value)) {
        if (lower === 'set-cookie') {
          for (const item of value) headers.append(name, item);
        } else {
          headers.set(name, value.join(', '));
        }
      } else {
        headers.set(name, String(value));
      }
    },
    getHeader(name) {
      return headers.get(name);
    },
    removeHeader(name) {
      headers.delete(name);
    },
    writeHead(code, headerObject = {}) {
      res.statusCode = code;
      for (const [key, value] of Object.entries(headerObject)) res.setHeader(key, value);
      return res;
    },
    write(chunk) {
      if (chunk === undefined || chunk === null) return;
      body += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8');
    },
    end(chunk) {
      res.write(chunk);
      res.writableEnded = true;
    },
  };

  return {
    res,
    toResponse({ omitBody = false } = {}) {
      const status = Number(res.statusCode) || 200;
      const nullBody = omitBody || [101, 204, 205, 304].includes(status);
      return new Response(nullBody ? null : body, { status, headers });
    },
  };
}

async function handleWeb(request) {
  const body =
    request.method === 'GET' || request.method === 'HEAD'
      ? Buffer.alloc(0)
      : Buffer.from(await request.arrayBuffer());

  const req = createNodeRequest(request, body);
  const { res, toResponse } = createNodeResponse();
  await handle(req, res);
  return toResponse({ omitBody: request.method === 'HEAD' });
}

/**
 * Vercel's Node.js runtime invokes `/api` files using the Web Standard `fetch`
 * handler. The shared router speaks Node's req/res API, so adapt it here.
 */
export default {
  async fetch(request) {
    return handleWeb(request);
  },
};
