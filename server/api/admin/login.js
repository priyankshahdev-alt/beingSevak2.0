import { and, eq, gt, or, sql } from 'drizzle-orm';
import { getDb } from '../../lib/db.js';
import { adminUsers, loginAttempts } from '../../db/schema.js';
import { ApiError, clientIp, readJson, route, send } from '../../lib/http.js';
import { burnPasswordCheck, verifyPassword } from '../../lib/password.js';
import { createSession, publicUser } from '../../lib/auth.js';
import { loginInput } from '../../lib/schemas.js';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;

export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const input = loginInput.parse(await readJson(req));
  const email = input.email.toLowerCase();
  const ip = clientIp(req).slice(0, 100);
  const db = getDb();

  const cutoff = new Date(Date.now() - WINDOW_MS);
  const [{ failures }] = await db
    .select({ failures: sql`count(*)::int` })
    .from(loginAttempts)
    .where(
      and(
        eq(loginAttempts.ok, false),
        gt(loginAttempts.createdAt, cutoff),
        or(eq(loginAttempts.email, email), eq(loginAttempts.ip, ip)),
      ),
    );

  if (failures >= MAX_FAILURES) {
    res.setHeader('Retry-After', '900');
    throw new ApiError(429, 'Too many sign-in attempts. Try again in 15 minutes.');
  }

  const rows = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  const user = rows[0];

  if (!user) {
    await burnPasswordCheck(input.password);
    await db.insert(loginAttempts).values({ email, ip, ok: false });
    throw new ApiError(401, 'Email or password is incorrect.');
  }

  const matches = await verifyPassword(input.password, user.passwordHash);
  await db.insert(loginAttempts).values({ email, ip, ok: matches });

  if (!matches) throw new ApiError(401, 'Email or password is incorrect.');
  if (!user.isActive) throw new ApiError(403, 'This account has been disabled.');

  await db.update(adminUsers).set({ lastLoginAt: new Date() }).where(eq(adminUsers.id, user.id));
  await createSession(user.id, req, res);

  send(res, 200, { user: publicUser(user) });
});
