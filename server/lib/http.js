export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export function send(res, status, body, headers = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(body === undefined ? '' : JSON.stringify(body));
}

export async function readJson(req) {
  const raw = req.body;
  if (raw === undefined || raw === null || raw === '') return {};
  if (typeof raw === 'object' && !Buffer.isBuffer(raw)) return raw;
  const text = Buffer.isBuffer(raw) ? raw.toString('utf8') : String(raw);
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError(400, 'The request body is not valid JSON.');
  }
}

export function methodGuard(req, allowed) {
  const method = (req.method || 'GET').toUpperCase();
  if (!allowed.includes(method)) {
    const error = new ApiError(405, `${method} is not allowed here.`);
    error.allow = allowed.join(', ');
    throw error;
  }
  return method;
}

export function clientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return forwarded || String(req.socket?.remoteAddress || '');
}

export function assertSameOrigin(req) {
  const method = (req.method || 'GET').toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') return;

  const origin = req.headers.origin;
  if (!origin) return;

  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim();

  let originHost = '';
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new ApiError(403, 'Bad request origin.');
  }

  if (!host || originHost !== host) {
    throw new ApiError(403, 'Cross-origin requests are not allowed.');
  }
}

/** Wraps a handler so thrown ApiError / ZodError become clean JSON responses. */
export function route(handler) {
  return async function wrapped(req, res) {
    try {
      assertSameOrigin(req);
      await handler(req, res);
    } catch (error) {
      const status = Number(error?.status) || (error?.issues ? 422 : 500);

      if (status >= 500) console.error('[api]', error);

      if (error?.issues) {
        send(res, 422, {
          error: 'Some fields need attention.',
          fields: error.issues.map((issue) => ({
            path: Array.isArray(issue.path) ? issue.path.join('.') : String(issue.path),
            message: issue.message,
          })),
        });
        return;
      }

      if (error?.allow) res.setHeader('Allow', error.allow);

      send(res, status, {
        error:
          status >= 500 && process.env.NODE_ENV === 'production'
            ? 'Something went wrong on our side. Please try again.'
            : error?.message || 'Request failed.',
        ...(error?.details ? { details: error.details } : {}),
      });
    }
  };
}
