import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { getDb } from '../../lib/db.js';
import { media } from '../../db/schema.js';
import { ApiError, clientIp, readJson, route, send } from '../../lib/http.js';
import { requireAdmin } from '../../lib/auth.js';
import { recordAudit } from '../../lib/audit.js';
import { deliveryUrl, uploadBuffer } from '../../lib/cloudinary.js';

const MAX_BYTES = 2.5 * 1024 * 1024;

const ALLOWED = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
  'application/pdf',
]);

const uploadInput = z.object({
  filename: z.string().max(300).optional(),
  mime: z.string().min(3).max(120),
  data: z.string().min(16),
  width: z.number().int().positive().max(20000).optional(),
  height: z.number().int().positive().max(20000).optional(),
  alt: z.string().max(300).optional(),
});

/** Uploads an admin file to Cloudinary and records its URL in `media`. */
export default route(async (req, res) => {
  if ((req.method || 'GET').toUpperCase() !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const { user } = await requireAdmin(req);
  const input = uploadInput.parse(await readJson(req));

  if (!ALLOWED.has(input.mime)) {
    throw new ApiError(415, 'That file type is not supported. Use an image or a PDF.');
  }

  const buffer = Buffer.from(input.data, 'base64');
  if (!buffer.length) throw new ApiError(400, 'The file is empty.');
  if (buffer.length > MAX_BYTES) {
    throw new ApiError(413, 'Files must be under 2.5 MB. Resize the image and try again.');
  }

  const resourceType = input.mime === 'application/pdf' ? 'raw' : 'image';
  const uploadId = randomUUID();
  const publicId = resourceType === 'raw' ? `${uploadId}.pdf` : uploadId;
  const rootFolder = (process.env.CLOUDINARY_FOLDER || 'Beingsevak').replace(/^\/+|\/+$/g, '');

  let result;
  try {
    result = await uploadBuffer(buffer, {
      // Upload straight into Beingsevak so every file is visible in the
      // Cloudinary Media Library folder without navigating subfolders.
      folder: rootFolder,
      publicId,
      resourceType,
    });
  } catch (error) {
    console.error('[cloudinary] upload failed', error);
    throw new ApiError(
      502,
      'The file could not be uploaded to Cloudinary. Check the Cloudinary credentials and try again.',
    );
  }

  const url = deliveryUrl(result, {
    animated: input.mime === 'image/gif',
    resourceType,
  });
  const kind = resourceType === 'raw' ? 'pdf' : 'image';
  const db = getDb();

  const [row] = await db
    .insert(media)
    .values({
      id: uploadId,
      provider: 'cloudinary',
      storageKey: result.public_id,
      url,
      kind,
      mime: input.mime,
      bytes: result.bytes || buffer.length,
      width: result.width ?? input.width ?? null,
      height: result.height ?? input.height ?? null,
      alt: input.alt ?? '',
      filename: input.filename ?? null,
      folder: rootFolder,
      createdBy: user.id,
    })
    .returning({
      id: media.id,
      url: media.url,
      kind: media.kind,
      mime: media.mime,
      bytes: media.bytes,
      width: media.width,
      height: media.height,
    });

  await recordAudit({
    userId: user.id,
    action: 'media.upload',
    entity: 'media',
    entityId: uploadId,
    diff: { url, provider: 'cloudinary', bytes: buffer.length },
    ip: clientIp(req),
  });

  send(res, 201, { media: row });
});
