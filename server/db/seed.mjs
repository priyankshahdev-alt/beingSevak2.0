import { neon } from '@neondatabase/serverless';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashPassword } from '../lib/password.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
for (const file of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(path.join(root, file));
    break;
  } catch {
    // Try the next file.
  }
}

const url = (process.env.DATABASE_URL || '').trim();
if (!url) {
  console.error(
    '\nDATABASE_URL is empty.\nPaste the pooled Neon connection string into .env.local, then run this again.\n',
  );
  process.exit(1);
}

const email = (process.env.SEED_ADMIN_EMAIL || 'Admin@gmail.com').trim().toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD || '';
const reset = process.argv.includes('--reset');

if (password.length < 8) {
  console.error('\nSEED_ADMIN_PASSWORD must be at least 8 characters.\n');
  process.exit(1);
}

const sql = neon(url);

const DEFAULT_SETTINGS = {
  siteName: 'Being Sevak Charitable Trust',
  logo: '/logo11.png',
  tagline: 'Sevak Bano',
  contact: {
    phone: '',
    email: '',
    whatsapp: '918879035035',
    address: '',
  },
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
    x: '',
    linkedin: '',
  },
  donation: {
    upiId: 'beingsevak@upi',
    upiName: 'Being Sevak Charitable Trust',
    bank: {},
  },
  nav: [],
  footer: {},
};

try {
  await sql`select 1 from admin_users limit 1`;
} catch {
  console.error(
    '\nTables are missing. Run `npm run db:push` first, then run the seed again.\n',
  );
  process.exit(1);
}

const passwordHash = await hashPassword(password);

const created = await sql`
  insert into admin_users (email, password_hash, name, role, must_change_password)
  values (${email}, ${passwordHash}, ${'Administrator'}, ${'admin'}, ${true})
  on conflict (email) do nothing
  returning id
`;

if (created.length) {
  console.log(`Admin account created: ${email}`);
} else if (reset) {
  await sql`
    update admin_users
       set password_hash = ${passwordHash},
           must_change_password = ${true},
           is_active = ${true}
     where email = ${email}
  `;
  console.log(`Admin password reset: ${email}`);
} else {
  console.log(`Admin account already exists: ${email} (use --reset to reset its password)`);
}

await sql`
  insert into settings (id, data)
  values (1, ${JSON.stringify(DEFAULT_SETTINGS)}::jsonb)
  on conflict (id) do nothing
`;

const [{ total: pages }] = await sql`select count(*)::int as total from pages`;
const [{ total: media }] = await sql`select count(*)::int as total from media`;

console.log(`Settings row ready. Pages: ${pages}. Media: ${media}.`);
console.log(
  password === 'Admin@123'
    ? 'Note: this is the temporary password. Change it after the first sign-in.'
    : 'Seed complete.',
);
