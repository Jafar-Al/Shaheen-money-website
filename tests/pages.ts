import { readdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { locales, pages, localePath } from '../src/i18n/config';

/** The blog posts' slugs: the same files in every language (src/lib/blog.ts). */
export const postSlugs = readdirSync(new URL('../src/content/blog/en/', import.meta.url)).map((file) => file.replace(/\.md$/, ''));

/** Every page and post in both locales, from the same registry the site is built from. */
export const allPaths = locales.flatMap((locale) =>
  [...Object.values(pages), ...postSlugs.map((slug) => `/blog/${slug}`)].map((path) => localePath(locale, path)),
);

/** A representative set for the heavier layout checks. */
export const keyPaths = [
  '/en',
  '/ar',
  '/en/media',
  '/ar/about',
  '/ar/security',
  '/en/contact',
  '/ar/blog',
  '/en/blog/cost-of-sending-200-dollars',
];

/**
 * The machine's processor cores, as the page sees them. With four or fewer
 * (most CI runners) the site keeps to lite motion, where the film waits for a
 * press (src/lib/motion/level.ts), so a test of either says which it means.
 */
export const setCores = (page: Page, cores: number) =>
  page.addInitScript((n) => Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => n }), cores);
