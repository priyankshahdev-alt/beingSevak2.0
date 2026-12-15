import { createRealtime, rawSql } from '@neon/realtime/server';
import { ApiError } from './http.js';

function databaseName() {
  const url = (process.env.DATABASE_URL || '').trim();
  if (!url) return '';
  try {
    return decodeURIComponent(new URL(url).pathname.replace(/^\/+/, ''));
  } catch {
    return '';
  }
}

let instance = null;

export function getRealtime() {
  const secret = (process.env.NEON_REALTIME_SECRET || '').trim();
  const db = databaseName();

  if (!secret || !db) {
    throw new ApiError(
      500,
      'Realtime is not configured. Run `neon env pull --service postgres --service realtime`.',
    );
  }

  if (!instance) {
    instance = createRealtime({
      secret,
      db,
      debugMode: process.env.NODE_ENV !== 'production',
    });
  }

  return instance;
}

/**
 * Read-only, deterministic, single SELECT. The table has a primary key and no
 * row-level security, which is what Realtime requires.
 */
export function noticesQuery() {
  return rawSql(
    `SELECT id, title, body, created_at FROM notices ORDER BY created_at DESC, id DESC LIMIT 50`,
  );
}
