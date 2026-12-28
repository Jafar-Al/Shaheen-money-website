import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from '../i18n/config';

export type Post = CollectionEntry<'blog'>;

/** `en/who-holds-your-money` → `who-holds-your-money` */
export const postSlug = (post: Post): string => post.id.split('/').slice(1).join('/');
export const postLocale = (post: Post): Locale => post.id.split('/')[0] as Locale;
export const postPath = (post: Post): string => `/blog/${postSlug(post)}`;

/** The title without its *emphasis* markers: for metadata and plain lists. */
export const plainTitle = (post: Post): string => post.data.title.replaceAll('*', '');

/**
 * Posts in one language, newest first (`order` settles a shared date).
 * Every post exists in every language: the language menu and the hreflang
 * links rely on it, so a missing translation stops the build.
 */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const all = await getCollection('blog');
  const slugs = (l: Locale) => all.filter((p) => postLocale(p) === l).map(postSlug).sort().join(', ');
  for (const l of locales) {
    if (slugs(l) !== slugs(locale)) throw new Error(`Blog posts differ between languages. ${locale}: ${slugs(locale)}. ${l}: ${slugs(l)}.`);
  }
  return all
    .filter((p) => postLocale(p) === locale)
    .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf() || a.data.order - b.data.order);
}
