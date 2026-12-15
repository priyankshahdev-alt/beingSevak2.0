import { v2 as cloudinary } from 'cloudinary';

let configured = false;

function client() {
  if (configured) return cloudinary;

  const url = (process.env.CLOUDINARY_URL || '').trim();
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  const apiKey = (process.env.CLOUDINARY_API_KEY || '').trim();
  const apiSecret = (process.env.CLOUDINARY_API_SECRET || '').trim();

  if (url) {
    cloudinary.config({ cloudinary_url: url, secure: true });
  } else if (cloudName && apiKey && apiSecret) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
  } else {
    const error = new Error(
      'Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env.local.',
    );
    error.status = 500;
    throw error;
  }

  configured = true;
  return cloudinary;
}

export function isCloudinaryConfigured() {
  const url = (process.env.CLOUDINARY_URL || '').trim();
  const cloudName = (process.env.CLOUDINARY_CLOUD_NAME || '').trim();
  const apiKey = (process.env.CLOUDINARY_API_KEY || '').trim();
  const apiSecret = (process.env.CLOUDINARY_API_SECRET || '').trim();
  return Boolean(url || (cloudName && apiKey && apiSecret));
}

export function uploadBuffer(
  buffer,
  { folder = '', publicId, resourceType = 'image', overwrite = false } = {},
) {
  const api = client();

  return new Promise((resolve, reject) => {
    const stream = api.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
        public_id: publicId,
        overwrite,
        unique_filename: false,
        use_filename: false,
        invalidate: true,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      },
    );

    stream.end(buffer);
  });
}

export function deliveryUrl(result, { animated = false, resourceType = 'image' } = {}) {
  if (!result?.secure_url) return '';
  if (resourceType === 'raw' || animated) return result.secure_url;

  // Cloudinary serves the smallest modern format and an automatic quality.
  return result.secure_url.replace('/upload/', '/upload/f_auto,q_auto/');
}

export async function deleteAsset(publicId, resourceType = 'image') {
  const api = client();
  return api.uploader.destroy(publicId, { resource_type: resourceType, invalidate: true });
}

export async function pingCloudinary() {
  const api = client();
  return api.api.ping();
}
