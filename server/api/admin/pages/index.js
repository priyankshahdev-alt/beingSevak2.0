import { and, eq, ilike, ne, or } from 'drizzle-orm';
import { getDb } from '../../../lib/db.js';
import { pages } from '../../../db/schema.js';
import { ApiError, clientIp, readJson, route, send } from '../../../lib/http.js';
import { requireAdmin } from '../../../lib/auth.js';
import { pageCreateInput } from '../../../lib/schemas.js';
import { recordAudit } from '../../../lib/audit.js';

const listColumns = {
  id: pages.id,
  kind: pages.kind,
  slug: pages.slug,
  path: pages.path,
  title: pages.title,
  status: pages.status,
  sortOrder: pages.sortOrder,
  version: pages.version,
  updatedAt: pages.updatedAt,
};

const one = (value) => (Array.isArray(value) ? value[0] : value);

export default route(async (req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  const { user } = await requireAdmin(req);
  const db = getDb();

  if (method === 'GET') {
    const kind = one(req.query?.kind);
    const status = one(req.query?.status);
    const q = String(one(req.query?.q) || '').trim();

    const conditions = [];
    if (kind) conditions.push(eq(pages.kind, String(kind)));
    if (status) conditions.push(eq(pages.status, String(status)));
    else conditions.push(ne(pages.status, 'archived'));
    if (q) {
      const pattern = `%${q.replace(/[%_]/g, '')}%`;
      conditions.push(or(ilike(pages.title, pattern), ilike(pages.slug, pattern)));
    }

    const rows = await db
      .select(listColumns)
      .from(pages)
      .where(and(...conditions))
      .orderBy(pages.kind, pages.sortOrder, pages.title);

    return send(res, 200, { pages: rows });
  }

  if (method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const input = pageCreateInput.parse(await readJson(req));

  const existing = await db
    .select({ id: pages.id })
    .from(pages)
    .where(eq(pages.slug, input.slug))
    .limit(1);

  if (existing[0]) {
    throw new ApiError(409, `The slug "${input.slug}" is already used by another record.`);
  }

  const [row] = await db
    .insert(pages)
    .values({
      kind: input.kind,
      slug: input.slug,
      path: input.path,
      title: input.title,
      data: input.data ?? {},
      seo: input.seo ?? null,
      status: input.status ?? 'draft',
      sortOrder: input.sortOrder ?? 0,
      updatedBy: user.id,
    })
    .returning();

  await recordAudit({
    userId: user.id,
    action: 'page.create',
    entity: 'page',
    entityId: row.id,
    diff: { kind: row.kind, slug: row.slug, title: row.title },
    ip: clientIp(req),
  });

  send(res, 201, { page: row });
});
