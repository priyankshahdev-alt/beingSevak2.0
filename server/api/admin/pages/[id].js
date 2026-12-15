import { desc, eq } from 'drizzle-orm';
import { getDb } from '../../../lib/db.js';
import { adminUsers, contentVersions, pages } from '../../../db/schema.js';
import { ApiError, clientIp, readJson, route, send } from '../../../lib/http.js';
import { requireAdmin } from '../../../lib/auth.js';
import { pageUpdateInput } from '../../../lib/schemas.js';
import { recordAudit } from '../../../lib/audit.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function pageId(req) {
  const id = String(req.query?.id || '');
  if (!UUID_RE.test(id)) throw new ApiError(404, 'That record was not found.');
  return id;
}

export default route(async (req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  const { user } = await requireAdmin(req);
  const db = getDb();
  const id = pageId(req);

  const rows = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
  const current = rows[0];
  if (!current) throw new ApiError(404, 'That record was not found.');

  if (method === 'GET') {
    const versions = await db
      .select({
        id: contentVersions.id,
        version: contentVersions.version,
        createdAt: contentVersions.createdAt,
        createdBy: adminUsers.email,
        data: contentVersions.data,
      })
      .from(contentVersions)
      .leftJoin(adminUsers, eq(contentVersions.createdBy, adminUsers.id))
      .where(eq(contentVersions.pageId, id))
      .orderBy(desc(contentVersions.version))
      .limit(20);

    return send(res, 200, { page: current, versions });
  }

  if (method === 'PUT' || method === 'PATCH') {
    const input = pageUpdateInput.parse(await readJson(req));

    if (input.version !== current.version) {
      throw new ApiError(
        409,
        'Someone else saved this record in another tab. Reload to see the latest version before saving.',
        { current },
      );
    }

    if (input.slug && input.slug !== current.slug) {
      const clash = await db
        .select({ id: pages.id })
        .from(pages)
        .where(eq(pages.slug, input.slug))
        .limit(1);
      if (clash[0]) throw new ApiError(409, `The slug "${input.slug}" is already used.`);
    }

    const { version: _version, ...fields } = input;

    // Keep the version that is being replaced.
    await db.insert(contentVersions).values({
      pageId: current.id,
      version: current.version,
      data: current.data,
      createdBy: user.id,
    });

    const [row] = await db
      .update(pages)
      .set({
        ...fields,
        data: fields.data === undefined ? current.data : fields.data,
        seo: fields.seo === undefined ? current.seo : fields.seo,
        status: fields.status === undefined ? current.status : fields.status,
        sortOrder:
          fields.sortOrder === undefined ? current.sortOrder : fields.sortOrder,
        updatedBy: user.id,
        updatedAt: new Date(),
        version: current.version + 1,
      })
      .where(eq(pages.id, id))
      .returning();

    await recordAudit({
      userId: user.id,
      action: 'page.update',
      entity: 'page',
      entityId: id,
      diff: {
        fields: Object.keys(fields),
        fromVersion: current.version,
        toVersion: row.version,
      },
      ip: clientIp(req),
    });

    return send(res, 200, { page: row });
  }

  if (method === 'DELETE') {
    if (current.status === 'archived') return send(res, 200, { ok: true });

    const [row] = await db
      .update(pages)
      .set({
        status: 'archived',
        updatedBy: user.id,
        updatedAt: new Date(),
        version: current.version + 1,
      })
      .where(eq(pages.id, id))
      .returning();

    await recordAudit({
      userId: user.id,
      action: 'page.archive',
      entity: 'page',
      entityId: id,
      diff: { slug: current.slug, title: current.title },
      ip: clientIp(req),
    });

    return send(res, 200, { ok: true, page: row });
  }

  res.setHeader('Allow', 'GET, PUT, DELETE');
  return send(res, 405, { error: 'Method not allowed.' });
});
