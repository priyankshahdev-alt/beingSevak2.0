import { z } from 'zod';

export const PAGE_KINDS = ['home', 'static', 'involved', 'mission', 'impact', 'legal'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HTTP_RE = /^https?:\/\//;

const seo = z
  .object({
    title: z.string().max(200).optional(),
    description: z.string().max(400).optional(),
    image: z.string().max(2000).optional(),
  })
  .partial();

export const loginInput = z.object({
  email: z
    .string()
    .trim()
    .min(3, 'Enter your email address.')
    .max(200)
    .refine((value) => EMAIL_RE.test(value), 'Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.').max(500),
});

export const passwordChangeInput = z.object({
  currentPassword: z.string().min(1, 'Enter your current password.').max(500),
  newPassword: z
    .string()
    .min(10, 'Use at least 10 characters.')
    .max(200, 'That password is too long.'),
});

export const pageCreateInput = z.object({
  kind: z.enum(PAGE_KINDS),
  slug: z
    .string()
    .trim()
    .min(1, 'A slug is required.')
    .max(120)
    .regex(SLUG_RE, 'Use lowercase letters, numbers and hyphens.'),
  path: z
    .string()
    .trim()
    .min(1, 'A path is required.')
    .max(200)
    .refine((value) => value.startsWith('/'), 'The path must start with /.'),
  title: z.string().trim().min(1, 'A title is required.').max(200),
  data: z.any(),
  seo: seo.nullish(),
  status: z.enum(['draft', 'published', 'archived']).optional(),
  sortOrder: z.number().int().min(0).max(100000).optional(),
});

export const pageUpdateInput = pageCreateInput.partial().extend({
  version: z.number().int().min(1),
});

export const settingsInput = z.object({
  data: z.any(),
});

export const mediaInput = z.object({
  url: z
    .string()
    .max(2000)
    .refine((value) => HTTP_RE.test(value), 'The file URL is invalid.'),
  storageKey: z.string().min(1).max(1000),
  thumbUrl: z
    .string()
    .max(2000)
    .refine((value) => HTTP_RE.test(value), 'The thumbnail URL is invalid.')
    .nullish(),
  kind: z.enum(['image', 'pdf', 'video']).optional(),
  mime: z.string().max(200).optional(),
  bytes: z.number().int().min(0).max(2_000_000_000).optional(),
  width: z.number().int().positive().max(20000).nullish(),
  height: z.number().int().positive().max(20000).nullish(),
  alt: z.string().max(300).optional(),
  folder: z.string().max(80).optional(),
});
