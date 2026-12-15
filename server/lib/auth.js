import { createHash, randomBytes } from 'node:crypto';
import { and, eq, gt, lt, ne } from 'drizzle-orm';
import { getDb } from './db.js';
import { adminSessions, adminUsers } from '../db/schema.js';
import { ApiError, clientIp } from './http.js';

export const SESSION_COOKIE = 'bs_admin';
const SESSION_MS = 12 * 60 * 60 * 1000;
const isProduction = process.env.NODE_ENV === 'production';

export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

export function parseCookies(header) {
  const out = {};
  String(header || '')
    .split(';')
    .forEach((part) => {
      const index = part.indexOf('=');
      if (index === -1) return;
      const name = part.slice(0, index).trim();
      if (!name) return;
      out[name] = decodeURIComponent(part.slice(index + 1).trim());
    });
  return out;
}

function cookieHeader(token, maxAge) {
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`,
  ];
  if (isProduction) parts.push('Secure');
  return parts.join('; ');
}

export function readSessionToken(req) {
  return parseCookies(req.headers.cookie || '')[SESSION_COOKIE] || '';
}

export function setSessionCookie(res, token) {
  res.setHeader('Set-Cookie', cookieHeader(token, Math.floor(SESSION_MS / 1000)));
}

export function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', cookieHeader('', 0));
}

export async function createSession(userId, req, res) {
  const db = getDb();
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_MS);

  await db.insert(adminSessions).values({
    userId,
    tokenHash: hashToken(token),
    ip: clientIp(req).slice(0, 100),
    userAgent: String(req.headers['user-agent'] || '').slice(0, 300),
    expiresAt,
  });

  setSessionCookie(res, token);

  // Housekeeping: drop this account's expired sessions.
  await db
    .delete(adminSessions)
    .where(
      and(eq(adminSessions.userId, userId), lt(adminSessions.expiresAt, new Date())),
    );

  return { token, expiresAt };
}

export async function getSession(req) {
  const db = getDb();
  const token = readSessionToken(req);
  if (!token) return null;

  const rows = await db
    .select({ session: adminSessions, user: adminUsers })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
    .where(
      and(
        eq(adminSessions.tokenHash, hashToken(token)),
        gt(adminSessions.expiresAt, new Date()),
      ),
    )
    .limit(1);

  const row = rows[0];
  if (!row || !row.user.isActive) return null;

  return { session: row.session, user: row.user, token };
}

export async function requireAdmin(req) {
  const session = await getSession(req);
  if (!session) throw new ApiError(401, 'Please sign in to continue.');
  return session;
}

export async function revokeCurrentSession(req, res) {
  const token = readSessionToken(req);
  if (token) {
    const db = getDb();
    await db.delete(adminSessions).where(eq(adminSessions.tokenHash, hashToken(token)));
  }
  clearSessionCookie(res);
}

export async function revokeOtherSessions(userId, currentSessionId) {
  const db = getDb();
  await db
    .delete(adminSessions)
    .where(and(eq(adminSessions.userId, userId), ne(adminSessions.id, currentSessionId)));
}

export function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    mustChangePassword: user.mustChangePassword,
    lastLoginAt: user.lastLoginAt,
  };
}
