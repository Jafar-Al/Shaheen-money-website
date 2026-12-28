import type { Page } from '@playwright/test';
import { locales, pages, localePath } from '../src/i18n/config';

/** Every page in both locales, from the same registry the site is built from. */
export const allPaths = locales.flatMap((locale) => Object.values(pages).map((path) => localePath(locale, path)));

/** A representative set for the heavier layout checks. */
export const keyPaths = [
  '/en',
  '/ar',
  '/en/media',
  '/ar/about',
  '/ar/security',
  '/en/contact',
];

/**
 * The machine's processor cores, as the page sees them. With four or fewer
 * (most CI runners) the site keeps to lite motion, where the film waits for a
 * press (src/lib/motion/level.ts), so a test of either says which it means.
 */
export const setCores = (page: Page, cores: number) =>
  page.addInitScript((n) => Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => n }), cores);
