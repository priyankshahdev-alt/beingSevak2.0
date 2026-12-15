import { publicUser, requireAdmin } from '../../lib/auth.js';
import { route, send } from '../../lib/http.js';

export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const { user, session } = await requireAdmin(req);

  send(res, 200, {
    user: publicUser(user),
    sessionExpiresAt: session.expiresAt,
  });
});
