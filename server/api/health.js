import { route, send } from '../lib/http.js';

/** Liveness check used by the dev runner before Vite starts. */
export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    res.setHeader('Allow', 'GET');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  send(res, 200, { ok: true, service: 'being-sevak-api' });
});
