import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '../db/schema.js';

const url = (process.env.DATABASE_URL || '').trim();

/**
 * Neon's HTTP driver needs no connection pool, which is what serverless
 * functions want. `db` is null until DATABASE_URL is set so the app can still
 * build and the public site can fall back to its defaults.
 */
export const db = url ? drizzle(neon(url), { schema }) : null;

export function getDb() {
  if (!db) {
    const error = new Error(
      'The database is not configured. Set DATABASE_URL in .env.local (and in Vercel).',
    );
    error.status = 500;
    throw error;
  }
  return db;
}

export { schema };
