import { desc, eq, sql } from 'drizzle-orm';
import { getDb } from '../../lib/db.js';
import { adminUsers, auditLog, media, pages } from '../../db/schema.js';
import { requireAdmin } from '../../lib/auth.js';
import { route, send } from '../../lib/http.js';

/** Recent admin activity, built from the real audit trail. */
export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  await requireAdmin(req);
  const db = getDb();
  const limit = Math.min(Math.max(Number(req.query?.limit) || 60, 1), 100);

  const rows = await db
    .select({
      id: auditLog.id,
      action: auditLog.action,
      entity: auditLog.entity,
      entityId: auditLog.entityId,
      diff: auditLog.diff,
      createdAt: auditLog.createdAt,
      actor: adminUsers.email,
      pageTitle: pages.title,
      pagePath: pages.path,
      mediaUrl: media.url,
      mediaFilename: media.filename,
    })
    .from(auditLog)
    .leftJoin(adminUsers, eq(auditLog.userId, adminUsers.id))
    .leftJoin(pages, sql`${pages.id}::text = ${auditLog.entityId}`)
    .leftJoin(media, sql`${media.id}::text = ${auditLog.entityId}`)
    .orderBy(desc(auditLog.createdAt))
    .limit(limit);

  send(res, 200, { activity: rows });
});
