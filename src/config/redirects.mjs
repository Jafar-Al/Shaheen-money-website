/**
 * Legacy URL map. Every URL the old site served keeps working
 * and passes its equity to the new locale tree.
 *
 * `/` is a temporary redirect on purpose: it leaves room to add
 * Accept-Language negotiation later without browsers having cached a
 * permanent answer. Everything else is permanent.
 *
 * Old in-page anchors (/#download, #network) still resolve: browsers carry
 * the fragment across redirects and the new homepage keeps elements with
 * those ids.
 */

/** The eleven posts published on the old site (checked 23 Sep 2026). */
const legacyPostSlugs = [
  'designing-for-access',
  'evolution-of-trust',
  'from-atm-to-connector',
  'future-of-trust-is-human',
  'human-blockchain',
  'inclusion-is-infrastructure',
  'mena-without-borders',
  'syria-rising',
  'trust-travels',
  'unleashing-mena',
  'value-pillars',
  'global-money-local-access',
  'started-in-washington',
  'last-mile-is-already-built',
];

/**
 * The site no longer has a blog: every post the old site published, and the
 * blog index in each language, lands on the homepage, so no link 404s.
 */
const postRedirects = Object.fromEntries(
  legacyPostSlugs.flatMap((slug) => [
    [`/blog/${slug}`, { status: 301, destination: '/en' }],
    [`/en/blog/${slug}`, { status: 301, destination: '/en' }],
    [`/ar/blog/${slug}`, { status: 301, destination: '/ar' }],
  ]),
);

/**
 * Pages the site used to have that are now sections of the homepage, or
 * that it no longer has (they go to the homepage). They were published on the new tree, so they keep working:
 * a permanent redirect to the anchor lands the visitor on the content they
 * asked for rather than on a menu.
 */
const mergedPaths = {
  '/how-it-works': '#how',
  '/cash-out': '#cash-out',
  '/coverage': '#network',
  '/pricing': '#pricing',
  '/help': '#faq',
};

const mergedPages = Object.fromEntries(
  ['en', 'ar'].flatMap((locale) => [
    ...Object.entries(mergedPaths).map(([from, hash]) => [
      `/${locale}${from}`,
      { status: 301, destination: `/${locale}${hash}` },
    ]),
    [`/${locale}/blog`, { status: 301, destination: `/${locale}` }],
    ...['/connectors', '/connectors/apply', '/connectors/apply/received', '/business', '/business/apply', '/business/apply/received'].map(
      (from) => [`/${locale}${from}`, { status: 301, destination: `/${locale}` }],
    ),
  ]),
);

/** @type {Record<string, { status: 301 | 302 | 308; destination: string }>} */
export const legacyRedirects = {
  '/': { status: 302, destination: '/en' },
  '/home-arabic': { status: 301, destination: '/ar' },
  '/about': { status: 301, destination: '/en/about' },
  '/blog': { status: 301, destination: '/en' },
  ...postRedirects,
  '/contact': { status: 301, destination: '/en/contact' },
  '/privacy-policy': { status: 301, destination: '/en/legal/privacy' },
  '/privacy-policy-ar': { status: 301, destination: '/ar/legal/privacy' },
  '/terms-of-service': { status: 301, destination: '/en/legal/terms' },
  '/terms-of-service-ar': { status: 301, destination: '/ar/legal/terms' },
  ...mergedPages,
};
