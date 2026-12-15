import { eq } from 'drizzle-orm';
import { getDb } from '../../lib/db.js';
import { adminUsers } from '../../db/schema.js';
import { ApiError, clientIp, readJson, route, send } from '../../lib/http.js';
import { hashPassword, verifyPassword } from '../../lib/password.js';
import {
  publicUser,
  requireAdmin,
  revokeOtherSessions,
} from '../../lib/auth.js';
import { passwordChangeInput } from '../../lib/schemas.js';
import { recordAudit } from '../../lib/audit.js';

export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'PUT') {
    res.setHeader('Allow', 'PUT');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const { user, session } = await requireAdmin(req);
  const input = passwordChangeInput.parse(await readJson(req));

  const matches = await verifyPassword(input.currentPassword, user.passwordHash);
  if (!matches) {
    throw new ApiError(400, 'Your current password is not correct.');
  }
  if (input.newPassword === input.currentPassword) {
    throw new ApiError(400, 'Choose a password you have not used here before.');
  }

  const db = getDb();
  const passwordHash = await hashPassword(input.newPassword);

  await db
    .update(adminUsers)
    .set({ passwordHash, mustChangePassword: false })
    .where(eq(adminUsers.id, user.id));

  // Any other signed-in device is signed out after a password change.
  await revokeOtherSessions(user.id, session.id);

  await recordAudit({
    userId: user.id,
    action: 'password.change',
    entity: 'admin_user',
    entityId: user.id,
    ip: clientIp(req),
  });

  send(res, 200, { ok: true, user: publicUser({ ...user, mustChangePassword: false }) });
});
