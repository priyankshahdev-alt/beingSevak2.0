import { eq, sql } from 'drizzle-orm';
import { getDb } from '../../../lib/db.js';
import { documents, media, pages, settings } from '../../../db/schema.js';
import { ApiError, clientIp, route, send } from '../../../lib/http.js';
import { requireAdmin } from '../../../lib/auth.js';
import { recordAudit } from '../../../lib/audit.js';
import { deleteAsset } from '../../../lib/cloudinary.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'DELETE') {
    res.setHeader('Allow', 'DELETE');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const { user } = await requireAdmin(req);
  const id = String(req.query?.id || '');
  if (!UUID_RE.test(id)) throw new ApiError(404, 'That file was not found.');

  const db = getDb();
  const rows = await db.select().from(media).where(eq(media.id, id)).limit(1);
  const item = rows[0];
  if (!item) throw new ApiError(404, 'That file was not found.');

  // Refuse to delete a file that a page, the settings or a document still uses.
  const [pageUse, settingUse, documentUse] = await Promise.all([
    db
      .select({ total: sql`count(*)::int` })
      .from(pages)
      .where(sql`strpos(${pages.data}::text, ${item.url}) > 0`)
      .then((r) => r[0]?.total ?? 0),
    db
      .select({ total: sql`count(*)::int` })
      .from(settings)
      .where(sql`strpos(${settings.data}::text, ${item.url}) > 0`)
      .then((r) => r[0]?.total ?? 0),
    db
      .select({ total: sql`count(*)::int` })
      .from(documents)
      .where(sql`strpos(${documents.fileUrl}, ${item.url}) > 0`)
      .then((r) => r[0]?.total ?? 0),
  ]);

  const used = pageUse + settingUse + documentUse;
  const force = String(req.query?.force || '') === '1';

  if (used > 0 && !force) {
    throw new ApiError(409, 'This file is still used on the website.', { used });
  }

  if (item.provider === 'cloudinary' && item.storageKey) {
    try {
      await deleteAsset(item.storageKey, item.kind === 'pdf' ? 'raw' : 'image');
    } catch (error) {
      console.error('[media] Cloudinary delete failed', error);
    }
  }

  await db.delete(media).where(eq(media.id, id));

  await recordAudit({
    userId: user.id,
    action: 'media.delete',
    entity: 'media',
    entityId: id,
    diff: { url: item.url, used, forced: force },
    ip: clientIp(req),
  });

  send(res, 200, { ok: true, used });
});
