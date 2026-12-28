import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { absoluteUrl, alternates, localePath, locales, pages, type PageKey } from '../i18n/config';
import { getPosts, postPath } from '../lib/blog';

/**
 * Every indexable URL in both locales, blog posts included, each with its
 * reciprocal hreflang alternates and x-default. A legal page whose document is
 * missing renders noindex, and is left out.
 */
export const GET: APIRoute = async () => {
  const skip = new Set<PageKey>();
  for (const doc of ['privacy', 'terms', 'cookies'] as const) {
    const entries = await Promise.all(locales.map((l) => getEntry('legal', `${l}/${doc}`)));
    if (entries.some((e) => !e)) skip.add(doc);
  }

  const urls: string[] = [];
  const entry = (path: string, locale: string, links: Array<{ hreflang: string; href: string }>, lastmod?: Date) =>
    `  <url>\n    <loc>${absoluteUrl(localePath(locale as never, path))}</loc>\n${
      lastmod ? `    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>\n` : ''
    }${links.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('\n')}\n  </url>`;

  for (const [key, path] of Object.entries(pages) as Array<[PageKey, string]>) {
    if (skip.has(key)) continue;
    for (const locale of locales) urls.push(entry(path, locale, alternates(path)));
  }
  for (const locale of locales) {
    for (const post of await getPosts(locale)) {
      const path = postPath(post);
      urls.push(entry(path, locale, alternates(path), post.data.updatedAt ?? post.data.publishedAt));
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
