import { and, desc, eq, ne, sql } from 'drizzle-orm';
import { getDb } from '../../lib/db.js';
import { documents, media, pages } from '../../db/schema.js';
import { requireAdmin } from '../../lib/auth.js';
import { route, send } from '../../lib/http.js';

const summary = {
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

export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  await requireAdmin(req);
  const db = getDb();

  const [byKind, recent, drafts, mediaCount, documentCount] = await Promise.all([
    db
      .select({ kind: pages.kind, total: sql`count(*)::int` })
      .from(pages)
      .where(ne(pages.status, 'archived'))
      .groupBy(pages.kind),
    db.select(summary).from(pages).orderBy(desc(pages.updatedAt)).limit(6),
    db
      .select(summary)
      .from(pages)
      .where(eq(pages.status, 'draft'))
      .orderBy(desc(pages.updatedAt))
      .limit(5),
    db
      .select({ total: sql`count(*)::int` })
      .from(media)
      .then((rows) => rows[0]?.total ?? 0),
    db
      .select({ total: sql`count(*)::int` })
      .from(documents)
      .where(and(eq(documents.status, 'published')))
      .then((rows) => rows[0]?.total ?? 0),
  ]);

  const counts = byKind.reduce((acc, row) => {
    acc[row.kind] = row.total;
    return acc;
  }, {});

  send(res, 200, {
    counts: {
      total: byKind.reduce((sum, row) => sum + row.total, 0),
      pages: counts.static ?? 0,
      home: counts.home ?? 0,
      missions: counts.mission ?? 0,
      impact: counts.impact ?? 0,
      involved: counts.involved ?? 0,
      media: mediaCount,
      documents: documentCount,
    },
    recent,
    drafts,
  });
});
