import { eq } from 'drizzle-orm';
import { getDb } from '../../lib/db.js';
import { settings } from '../../db/schema.js';
import { ApiError, clientIp, readJson, route, send } from '../../lib/http.js';
import { requireAdmin } from '../../lib/auth.js';
import { settingsInput } from '../../lib/schemas.js';
import { recordAudit } from '../../lib/audit.js';

export default route(async (req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  const { user } = await requireAdmin(req);
  const db = getDb();

  if (method === 'GET') {
    const rows = await db.select().from(settings).where(eq(settings.id, 1)).limit(1);
    return send(res, 200, { settings: rows[0] ?? null });
  }

  if (method !== 'PUT') {
    res.setHeader('Allow', 'GET, PUT');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const input = settingsInput.parse(await readJson(req));

  if (input.data == null || typeof input.data !== 'object') {
    throw new ApiError(422, 'Settings must be an object.');
  }

  const rows = await db
    .insert(settings)
    .values({ id: 1, data: input.data, updatedBy: user.id })
    .onConflictDoUpdate({
      target: settings.id,
      set: { data: input.data, updatedBy: user.id, updatedAt: new Date() },
    })
    .returning();

  await recordAudit({
    userId: user.id,
    action: 'settings.update',
    entity: 'settings',
    entityId: '1',
    ip: clientIp(req),
  });

  send(res, 200, { settings: rows[0] });
});
