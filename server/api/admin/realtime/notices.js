import { requireAdmin } from '../../../lib/auth.js';
import { getRealtime, noticesQuery } from '../../../lib/realtime.js';
import { route, send } from '../../../lib/http.js';

/**
 * Returns a short-lived sealed capability for the notice-board query. The SQL
 * and parameters are signed on the server; the browser never sees them.
 */
export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  await requireAdmin(req);
  const sealedQuery = await getRealtime().seal({ query: noticesQuery() });

  send(res, 200, { sealedQuery });
});
