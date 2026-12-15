import { revokeCurrentSession } from '../../lib/auth.js';
import { route, send } from '../../lib/http.js';

export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  await revokeCurrentSession(req, res);
  send(res, 200, { ok: true });
});
