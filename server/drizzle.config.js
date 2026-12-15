import { defineConfig } from 'drizzle-kit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// This file lives in server/. .env.local lives at the repo root.
const here = path.dirname(fileURLToPath(import.meta.url));
for (const file of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(here, '..', file));
    break;
  } catch {
    // No env file: `drizzle-kit generate` still works, `push` needs DATABASE_URL.
  }
}

export default defineConfig({
  dialect: 'postgresql',
  // Paths are relative to the repo root, where the npm scripts run.
  schema: './server/db/schema.js',
  out: './server/db/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL || '',
  },
  strict: true,
  verbose: true,
});
