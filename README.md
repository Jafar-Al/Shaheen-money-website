# Shaheen Money website

The website of Shaheen Money, a global wallet and peer-to-peer payment network: receive money from
abroad, hold it in dollars, send or pay, and cash out. English and Arabic,
with full right-to-left layouts.

**Stack:** [Astro 7](https://astro.build) (static pages, serverless endpoints),
Tailwind CSS 4, TypeScript, Playwright. Hosted on Vercel.

## Quick start

Node 22.12 or newer (`.nvmrc`).

```bash
npm ci
npm run dev          # http://localhost:4321/en
npm run build        # production build, into .vercel/output
npm run preview      # serves that build with Vercel's routing, headers and CSP
```

No `.env` is needed to run or build. `.env.example` lists the optional
services: form delivery, rate limiting, bot protection, analytics and the
operations console.

## Structure

| Path | Contents |
| --- | --- |
| `src/pages/[locale]/` | Every page, built once for `/en` and once for `/ar`. The page list is `pages` in `src/i18n/config.ts`; the sitemap, share images and tests derive from it. |
| `src/copy/` | All visitor-facing text, English and Arabic side by side. A missing Arabic key is a type error. |
| `src/data/` | Company facts, third-party figures, the map's cities and the media kit. Every number carries a source and a date; an empty fact removes its section. |
| `src/content/legal/` | Terms, privacy and cookies, in Markdown. |
| `src/content/blog/` | Blog posts in Markdown, the same slug in each language. Every post lists the sources of its figures and the day they were checked. |
| `src/components/`, `src/layouts/`, `src/styles/` | The interface. |
| `src/lib/`, `src/scripts/` | Build-time geometry and share images, motion, and the pages' behaviour. |
| `src/lib/forms/`, `src/pages/api/forms/` | The contact form's server side: strict schema, rate limit, delivery. |
| `src/admin/`, `src/server/admin/`, `src/pages/api/admin/` | The staff operations console and its API. |
| `src/config/` | Site constants, security headers, redirects. |
| `design/tokens.json` | Colour, type, spacing and motion values. `npm run tokens` writes `src/styles/tokens.css`. |
| `scripts/` | Build steps, output checks, and the generators for icons, fonts, the media kit and the PDFs. |
| `tests/` | Playwright: pages, accessibility, palette, forms and the console. |

## Pages

| Path | Page |
| --- | --- |
| `/` | How it works, the ways to add money and cash out, what it costs, questions, and the app |
| `/about` | The founder's words, the values and the company |
| `/blog` | Posts on digital dollars, costs, cash pickup and staying safe; linked from the footer |
| `/contact` | The contact form and every other way to reach the team |
| `/media` | Logos, colours, type, screenshots, and the company documents as PDF |
| `/security` | How money and accounts are protected, and how to report a vulnerability |
| `/get-the-app` | Both app stores |
| `/accessibility`, `/legal/terms`, `/legal/privacy`, `/legal/cookies` | Statements and policies |

`https://shaheen.money/download` is the one link for posters and QR codes:
phones go to their store, everything else to `/get-the-app`.

### Adding a language

1. Add it to `locales` and `localeMeta` in `src/i18n/config.ts`. The language
   menu reads the same list.
2. Add its copy beside the English in `src/copy/` and `src/data/`, and its
   documents and posts in `src/content/legal/<locale>/` and
   `src/content/blog/<locale>/`.
3. Run `npm run verify`.

## Checks

`npm run verify` runs everything below except Lighthouse. CI runs it all on
every pull request and on `main`.

| Command | Guards |
| --- | --- |
| `npm run lint:styles` | Design tokens, right-to-left safe utilities, the palette |
| `npm run check` | Types, in Astro and TypeScript |
| `npm run build` | Token contrast (WCAG), then the site, share images and edge rules |
| `npm run check:dist` | The built pages: metadata, hreflang, links, images, CSP-safe markup, size budgets |
| `npm test` | Accessibility (axe, WCAG 2.2 AA) on every page, layout from 320 px up, privacy, headers, the download button per device, the forms and the console |
| Lighthouse CI | Loading speed and page weight on a mid-range phone (`lighthouserc.json`) |

`npm run check:launch` lists the facts and settings still to be supplied.

## Deployment

Every push to `main` deploys to production on Vercel; every other branch gets
a preview. Setup, environment variables and form delivery are in
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Releases are git tags with an entry in [CHANGELOG.md](CHANGELOG.md). To go back
to one, promote its deployment again in Vercel.

## Documentation

- [Design system](docs/DESIGN.md): colour, type, layout, motion and components
- [Deployment](docs/DEPLOYMENT.md): hosting, domain, forms and services
- Operations console: [sign-in and access](docs/ADMIN_AUTH_INTEGRATION.md),
  [connecting the app's data](docs/ADMIN_API_INTEGRATION.md) and
  [data requirements](docs/ADMIN_DATA_REQUIREMENTS.md)

---

© Bankey LLC, doing business as Shaheen Money. All rights reserved. Partner
names and logos belong to their owners. Fonts are used under the SIL Open Font
License (`src/assets/fonts/LICENSES/`).
