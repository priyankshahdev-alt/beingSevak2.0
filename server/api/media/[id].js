import { eq } from 'drizzle-orm';
import { getDb } from '../../lib/db.js';
import { media } from '../../db/schema.js';
import { route } from '../../lib/http.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Public, immutable file endpoint. Images and PDFs stored in Postgres are
 * served from here, so no Blob/object storage is needed.
 */
export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }

  const id = String(req.query?.id || '');
  if (!UUID_RE.test(id)) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'File not found.' }));
    return;
  }

  const db = getDb();
  const rows = await db
    .select({
      data: media.data,
      mime: media.mime,
      filename: media.filename,
      url: media.url,
    })
    .from(media)
    .where(eq(media.id, id))
    .limit(1);

  const row = rows[0];
  if (!row) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'File not found.' }));
    return;
  }

  // Cloudinary uploads are served from their own CDN.
  if (!row.data && /^https?:\/\//.test(row.url || '')) {
    res.statusCode = 302;
    res.setHeader('Location', row.url);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end();
    return;
  }

  if (!row.data) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'File not found.' }));
    return;
  }

  let bytes = row.data;
  if (typeof bytes === 'string') {
    bytes = bytes.startsWith('\\x')
      ? Buffer.from(bytes.slice(2), 'hex')
      : Buffer.from(bytes, 'base64');
  }

  const buffer = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);

  res.statusCode = 200;
  res.setHeader('Content-Type', row.mime || 'application/octet-stream');
  res.setHeader('Content-Length', String(buffer.length));
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  if (row.filename) {
    res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(row.filename)}"`);
  }
  res.end(buffer);
});
