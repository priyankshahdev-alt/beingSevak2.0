import { getDb } from './db.js';
import { auditLog } from '../db/schema.js';

/**
 * Best-effort audit trail. A failure here must never fail the actual save,
 * so the error is logged and swallowed.
 */
export async function recordAudit({ userId, action, entity, entityId, diff, ip }) {
  try {
    const db = getDb();
    await db.insert(auditLog).values({
      userId: userId || null,
      action,
      entity,
      entityId: entityId == null ? null : String(entityId),
      diff: diff ?? null,
      ip: ip ? String(ip).slice(0, 100) : null,
    });
  } catch (error) {
    console.error('[audit]', error);
  }
}
