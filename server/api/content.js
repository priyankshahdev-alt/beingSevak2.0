import { eq } from 'drizzle-orm';
import { getDb } from '../lib/db.js';
import { pages, settings } from '../db/schema.js';
import { route, send } from '../lib/http.js';

/**
 * Public content feed. One request per visitor, cached at the edge for a
 * minute. Every page falls back to its built-in defaults if this fails.
 */
export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const db = getDb();

  const [pageRows, settingRows] = await Promise.all([
    db
      .select({
        id: pages.id,
        kind: pages.kind,
        slug: pages.slug,
        path: pages.path,
        title: pages.title,
        data: pages.data,
        seo: pages.seo,
        sortOrder: pages.sortOrder,
        updatedAt: pages.updatedAt,
        version: pages.version,
      })
      .from(pages)
      .where(eq(pages.status, 'published'))
      .orderBy(pages.kind, pages.sortOrder, pages.title),
    db.select().from(settings).where(eq(settings.id, 1)).limit(1),
  ]);

  const stamp = pageRows.reduce(
    (latest, page) => Math.max(latest, new Date(page.updatedAt).getTime()),
    0,
  );
  const etag = `W/"c${pageRows.length}-${stamp}"`;

  if (req.headers['if-none-match'] === etag) {
    res.statusCode = 304;
    res.setHeader('ETag', etag);
    res.setHeader('Cache-Control', 'no-store');
    res.end();
    return;
  }

  send(
    res,
    200,
    {
      settings: settingRows[0]?.data ?? null,
      pages: pageRows,
      generatedAt: new Date().toISOString(),
    },
    {
      ETag: etag,
      'Cache-Control': 'no-store',
    },
  );
});
