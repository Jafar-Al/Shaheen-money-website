import { z } from 'astro/zod';

/**
 * Strict allow-lists: unknown fields are rejected, every
 * string is trimmed and capped, and each field exists for a stated purpose
 * Error messages are codes; the page maps them to localised text.
 */
export const PHONE = /^\+?[0-9][0-9\s\-().]{6,19}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const required = (max: number) => z.string().trim().min(1, 'required').max(max, 'too_long');
const locale = z.enum(['en', 'ar']);
const consent = z.literal('yes', { error: 'required' });

export const contactSchema = z.strictObject({
  locale,
  topic: z.enum(['support', 'partnership', 'press', 'other'], { error: 'required' }),
  name: required(120),
  email: z.string().trim().min(1, 'required').max(254, 'too_long').regex(EMAIL, 'email'),
  message: required(3000),
  consent,
});

export type ContactMessage = z.infer<typeof contactSchema>;
