import { desc, sql } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '../../lib/db.js';
import { notices } from '../../db/schema.js';
import { clientIp, readJson, route, send } from '../../lib/http.js';
import { requireAdmin } from '../../lib/auth.js';
import { recordAudit } from '../../lib/audit.js';

const noticeInput = z.object({
  title: z.string().trim().min(1, 'Add a title.').max(160),
  body: z.string().trim().max(1000).optional().default(''),
});

export default route(async (req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  const { user } = await requireAdmin(req);
  const db = getDb();

  if (method === 'GET') {
    const rows = await db.select().from(notices).orderBy(desc(notices.createdAt)).limit(50);
    return send(res, 200, { notices: rows });
  }

  if (method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const input = noticeInput.parse(await readJson(req));

  // The txid comes back from the write itself, so the client can await it.
  const [row] = await db
    .insert(notices)
    .values({ title: input.title, body: input.body, createdBy: user.id })
    .returning({
      id: notices.id,
      title: notices.title,
      body: notices.body,
      createdAt: notices.createdAt,
      txid: sql`pg_current_xact_id()::text`,
    });

  await recordAudit({
    userId: user.id,
    action: 'notice.create',
    entity: 'notice',
    entityId: row.id,
    diff: { title: row.title },
    ip: clientIp(req),
  });

  send(res, 201, { notice: row, txid: row.txid });
});
