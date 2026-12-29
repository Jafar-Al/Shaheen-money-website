import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '../../lib/og';
import { locales, pages, type Locale, type PageKey } from '../../i18n/config';
import { getPosts, postPath } from '../../lib/blog';
import { blog } from '../../copy/blog';
import { common } from '../../copy/common';
import { home } from '../../copy/home';
import { security, about } from '../../copy/trust';
import { media } from '../../copy/media';
import { contactPage } from '../../copy/support';
import { getApp, accessibility } from '../../copy/misc';
import { splitHeadline } from '../../lib/headline';

/**
 * One 1200×630 image per page and per blog post, per language, generated at build. Titles
 * keep their *emphasis* markers: the image sets that word in italic.
 */
function titleFor(key: PageKey, l: Locale): string {
  const titles: Record<PageKey, string> = {
    // The same word the hero sets in italic.
    home: home[l].hero.title
      .map((line) => {
        const [lead, word] = splitHeadline(line);
        return word ? `${lead}*${word}*` : lead;
      })
      .join('\n'),
    about: about[l].title,
    blog: blog[l].title,
    media: media[l].title,
    contact: contactPage[l].title,
    getApp: getApp[l].title,
    security: security[l].title,
    privacy: common[l].footer.privacy,
    terms: common[l].footer.terms,
    cookies: common[l].footer.cookies,
    accessibility: accessibility[l].title,
  };
  return titles[key];
}

type Props = { locale: Locale; title: string };

export const getStaticPaths = (async () => {
  const paths: Array<{ params: { slug: string }; props: Props }> = [];
  for (const locale of locales) {
    for (const [key, path] of Object.entries(pages) as Array<[PageKey, string]>) {
      paths.push({
        params: { slug: `${locale}${path === '/' ? '/index' : path}` },
        props: { locale, title: titleFor(key, locale) },
      });
    }
    for (const post of await getPosts(locale)) {
      paths.push({ params: { slug: `${locale}${postPath(post)}` }, props: { locale, title: post.data.title } });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as Props);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
