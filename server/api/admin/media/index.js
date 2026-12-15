import { and, desc, eq } from 'drizzle-orm';
import { getDb } from '../../../lib/db.js';
import { media } from '../../../db/schema.js';
import { clientIp, readJson, route, send } from '../../../lib/http.js';
import { requireAdmin } from '../../../lib/auth.js';
import { mediaInput } from '../../../lib/schemas.js';
import { recordAudit } from '../../../lib/audit.js';

const one = (value) => (Array.isArray(value) ? value[0] : value);

function kindFromMime(mime = '') {
  if (mime.startsWith('video/')) return 'video';
  if (mime === 'application/pdf') return 'pdf';
  return 'image';
}

export default route(async (req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  const { user } = await requireAdmin(req);
  const db = getDb();

  if (method === 'GET') {
    const kind = one(req.query?.kind);
    const folder = one(req.query?.folder);

    const conditions = [];
    if (kind) conditions.push(eq(media.kind, String(kind)));
    if (folder) conditions.push(eq(media.folder, String(folder)));

    const rows = await db
      .select()
      .from(media)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(desc(media.createdAt))
      .limit(120);

    return send(res, 200, { media: rows });
  }

  if (method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const input = mediaInput.parse(await readJson(req));

  const [row] = await db
    .insert(media)
    .values({
      url: input.url,
      storageKey: input.storageKey,
      thumbUrl: input.thumbUrl ?? null,
      kind: input.kind ?? kindFromMime(input.mime),
      mime: input.mime ?? null,
      bytes: input.bytes ?? null,
      width: input.width ?? null,
      height: input.height ?? null,
      alt: input.alt ?? '',
      folder: input.folder ?? 'general',
      createdBy: user.id,
    })
    .returning();

  await recordAudit({
    userId: user.id,
    action: 'media.create',
    entity: 'media',
    entityId: row.id,
    diff: { url: row.url, kind: row.kind },
    ip: clientIp(req),
  });

  send(res, 201, { media: row });
});
