# Shaheen Money — website

> **بالعربي باختصار:** هذا هو الموقع الجديد لشاهين موني. الموقع كله خمس صفحات بالقائمة الرئيسية: الرئيسية، من نحن، الأعمال، المدونة، تواصل معنا، ومعها صفحة إعلام وهوية (الشعارات وملفات الشركة) وصفحة أمان بالفوتر. الصفحة الرئيسية بتخدم نوعين من الزوار: اللي بدو ينزّل التطبيق فوراً (الصقر بيطير وبيستقر بالنص، تحته سلوجن وزر تنزيل واحد بيعرف جهازك لحاله)، واللي بدو يقرأ أولاً (كيف بيشتغل مع الفيديو، السحب النقدي، صفر عمولة، الشبكة على كرة أرضية حقيقية، والأسئلة الشائعة). الموقع كامل بالعربي والإنجليزي (`/ar` و`/en`)، وما في ولا رقم أو ادعاء عن الشركة إلا إذا انضاف مع مصدره بملف `src/data/facts.ts`. لتعرف شو ناقص قبل الإطلاق: `npm run check:launch`.

Astro 7 (static) on Vercel, Tailwind CSS 4, English and Arabic with full RTL.

## Trying the operations console (demo)

> **للتجربة بس:** هاي حسابات تجريبية. البيانات وهمية، وما في ولا رسالة بتنبعت ولا فلوس بتتحرك.
> الحسابات بتوقف لحالها لما تنربط قاعدة البيانات الحقيقية.

Open `/x7k9p-dashboard/sign-in` and sign in with email and password. Every
account below uses the same password:

**Password: `feather-line-demo`**

| Role | Email | What it can do |
| --- | --- | --- |
| Administrator (everything) | `admin@shaheen.test` | Every page, including **Actions** (messages, money, refunds) |
| Operations | `operations@shaheen.test` | Users, transactions and the network; no money actions |
| Compliance | `compliance@shaheen.test` | Users with full emails, exports, the security log |
| Support | `support@shaheen.test` | Users and transactions, with emails partly masked |
| App user | `app.user@shaheen.test` | Nothing: shows that an app user is refused |

These are demo accounts on the reserved `.test` domain, listed in
`src/admin/mock/admins.ts`. They work under `npm run dev`, and on a Vercel
deployment with these two environment variables:

| Variable | Value |
| --- | --- |
| `ADMIN_DEMO` | `true` |
| `ADMIN_SESSION_SECRET` | the key printed by `npm run admin:secret` |

They show generated data only, nothing they do sends a message or moves
money, and they stop working by themselves once
`src/server/admin/shaheen-source.ts` is connected to the real database
(`connected = true`). Real staff accounts are made with `npm run admin:add`
and are never listed here.

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321/en  (forms work here)
npm run build        # production build into .vercel/output
npm run preview      # serves the build with Vercel's routing, headers and CSP emulated
```

Node 22.12+ (see `.nvmrc`). Copy `.env.example` to `.env` if you need any of the optional services locally.

## How the site is put together

| Where | What |
|---|---|
| `src/pages/[locale]/…` | Every page exists once and is built for `/en` and `/ar`. The page list is `src/i18n/config.ts` (`pages`): navigation, sitemap, OG images and the tests all derive from it. |
| `src/data/media.ts` | The press kit: brand files (checked to exist at build time) and the pitch deck / company profile slots. |
| `src/copy/*.ts` | All visitor-facing text, English and Arabic side by side. `defineCopy` makes the Arabic a type error if it drifts from the English. Register: warm Levantine for marketing, Modern Standard Arabic for security, pricing, forms and legal. |
| `src/data/facts.ts` | **The only place claims about the company live** (licence, fees, ratings, network figures…). Every number must carry a source and an as-of date. Empty facts render nothing in production. |
| `src/data/stats.ts` | Third-party figures (World Bank, UN), each checked against its source. |
| `src/data/network-map.ts` | Cities and corridors on the hero atlas and the network globe. |
| `src/content/legal/` | Markdown. Same slug in `en/` and `ar/` = translations of each other. |
| `design/tokens.json` | The design system's values. `npm run tokens` regenerates `src/styles/tokens.css` and fails if any colour pair misses WCAG contrast or any colour is purple. **`docs/DESIGN.md`** explains the system (The Feather Line): the idea, colour, type, motion and the decisions behind them. |
| `src/config/` | Site constants (store links, socials), security headers, legacy redirects, the download link. |
| `src/lib/forms/` | The form endpoints' server side: strict schemas, rate limiting, delivery. |

### Preview the gaps

`npm run dev` (or any build with `PUBLIC_SHOW_CONTENT_GAPS=true`) shows a dashed "Content needed" box everywhere a fact or document is missing, saying what is needed and where it goes. Production builds never show them: the section is simply left out.

## The site is five pages

| Page | What it is |
|---|---|
| `/` | The landing page. Serves both visitors (below). |
| `/about` | The story (Bankey → Empowch → Shaheen), the mission, the principles, leadership. |
| `/contact` | The form, the channels, and where press and partnership enquiries go. |

The header links to none of them but `/` (the logo): `/about` and `/contact` are linked from the footer, with `/media` (logos, brand rules, colour, type, company documents), `/security`, `/get-the-app`, `/accessibility` and the legal documents.

What used to be `/how-it-works`, `/cash-out`, `/coverage`, `/pricing` and `/help` are now sections of the homepage, each with a stable id (`#how`, `#cash-out`, `#network` (the link to MoneyGram's country list, in the same section), `#pricing`, `#faq`), and each old URL 301s to its section (`src/config/redirects.mjs`). `/connectors` and `/business`, with their old sub-pages, 301 to the homepage.

The header is the logo, the language and one action, on every screen. The language menu (`src/components/site/LocaleSwitch.astro`) is a native `<details>` that lists every entry of `locales` in `src/i18n/config.ts`, each in its own name: a new language needs its copy and its entry there, and no change to the header.

### The homepage

It serves two visitors, and the first never has to scroll past anything belonging to the second:

1. **The one who came to download.** The Shaheen falcon flies in and lands on Abu Dhabi on a quiet atlas, and its feathers run out as routes to the cities people send from. From there, lines run out to the capitals, which are named, in the page's language: the nine Arab capitals, then, a step quieter, capitals across Africa, Europe, Asia and the Americas (`capitals` in `src/data/network-map.ts`, kept apart from the globe's cities) (`src/components/home/Hero.astro`, `HeroAtlas.astro`; the atlas is drawn at build time from `src/lib/atlas.ts`). The falcon animation itself is untouched (`FalconFlight.astro`). Over it, the slogan, a line of text saying what the account does, and **one download button** that knows the device: iPhone/iPad → App Store, Android → Google Play, computer → the "Get the app" page with both stores (no pop-up, no QR code, and no choice to make on a phone). The button says "Download the app" on every device and never names a platform. Beside it, a quieter control for the second visitor, and one line under both: no fees to receive, send or pay (it shows only while the fee schedule in `src/data/facts.ts` says so). Nothing else sits on the map. On a phone held sideways the map moves the falcon to the far right, so the words never meet the falcon.
2. **The one who wants to understand first.** Five short sections, about eight screens in all, in the order people ask: how it works (four steps beside the ten-second brand film, `src/components/media/Film.astro`), the ways to add money and to cash out (cash, card or bank transfer, USDC: where each one works, from `facts.moneyWays`), what it costs (receiving, sending and paying print as "No fee", and the pickup partner's own fee is listed), the questions people ask before they open an account, and the download (three steps, the one button, the app). Sections whose content does not exist yet (customer voices) do not render, and the numbering follows. It is short on purpose: the first version was twice as long and read as crowded.

The design system behind it (The Feather Line) is written up in **`docs/DESIGN.md`**: two temperatures (Night for the digital world, Paper for cash and reading), Instrument Serif with one italic word per headline, Noto Naskh Arabic chosen by specimen, hairlines instead of cards, and motion in a few verbs built on CSS and a few small modules in `src/lib/motion/` (no animation library). Sections land as they are reached, built so content can never be stranded invisible: only an element the script has *started observing* is hidden, and a timeout clears anything still pending after four seconds. Reduced motion shows every final state.

The universal download link is **`https://shaheen.money/download`** — use it on posters and in QR codes. The edge sends phones to their store and everyone else to `/en/get-the-app` (or `/ar/download` → `/ar/get-the-app`), and answers `Vary: User-Agent` so no shared cache serves one device's answer to another.

The device is decided in exactly one place: the inline script in `src/layouts/BaseLayout.astro`, which runs before first paint. `src/scripts/smart-download.ts` reads that answer off `<html data-platform>` rather than working it out again, so the store the link opens is decided in one place. iPadOS reports itself as a Mac, so the test is `maxTouchPoints > 0`: a Mac reports 0 and every iPad reports 5, and the expensive mistake is sending someone holding an iPad to a page of store links. An Android phone whose browser is set to "Desktop site" reports a Linux desktop but still has a touchscreen, so Linux with touch counts as Android (a Linux laptop with a touchscreen lands on Google Play's web page, which does no harm). On the Get the app page, and in the footer, a phone sees only its own store's badge; a computer sees both.

### The films

`motion/` holds three ten-second motion-graphics films, each a single
self-contained HTML file rendered to a 1920×1080 60fps MP4, all in the
brand palette.

| | Film | What the motion is *for* |
|---|---|---|
| **01** | **The journey** | What the app does, silently, in ten seconds: money travels one unbroken line through four stops, and the four then collapse into one app. |
| **02** | **Pour** | Money arriving and gathering — one balance filling one wallet. |
| **03** | **Swarm** | People, not machines: thousands of separate points that only mean something together. |

The rule they are built on is that **every movement has to carry
information**; if a thing moves and the viewer learns nothing from it
moving, it comes out. In film 01 that is the structure: there is exactly one
moving object, and every other movement on screen is a consequence of it
arriving somewhere. Stations do not pop on a timer — each lights at the
moment the money reaches it, cued off the path's own arc length — and the
closing move is the sentence *four steps, one app* said without words.

Colour follows the same contrast rules as the site: cyan on navy only,
brand blue on white only (the icons inside the white station discs), white
on navy. Cyan on white and blue on navy both fail, and the token build
refuses both.

```bash
npm run motion            # all three into motion/out/
npm run motion:preview    # 12fps, for a fast look
```

Frames are *stepped*, not recorded: each scene exposes
`renderFrame(seconds)` which sets the whole stage for that instant and keeps
no state, so there are no dropped frames and the same bytes come out every
time. Nothing is random either — every scatter comes from a seeded
generator. The mark is never redrawn: `motion/lib/falcon.js` is generated
from `src/assets/brand/falcon.svg`, and film 03 rasterises that path to
place each of its particles, so the swarm resolves into the real mark to the
pixel. See `motion/README.md`.

### The press kit

`npm run media` regenerates `public/media/` from the one vector master (`src/assets/brand/falcon.svg`), so the files a journalist downloads and the mark the site renders cannot drift apart. `src/data/media.ts` reads each file's real size off disk and **fails the build if a listed file is missing**. The pitch deck and the company profile are pages of the site (`src/pages/[locale]/media/`, copy in `src/copy/docs.ts`), printed to PDF in English and Arabic by `npm run build && npm run docs && npm run build`; run it again after changing their copy. The brand guidelines slot is still empty: drop a PDF into `public/media/` and set its `file`; until then it shows a "content needed" marker in dev and nothing in production.

## Quality gates

`npm run verify` runs them all locally; CI (`.github/workflows/ci.yml`) runs them on every pull request.

| Command | Checks |
|---|---|
| `npm run tokens -- --check` | Tokens are current; every colour pair meets its WCAG threshold; banned pairs (cyan on white, blue on navy) still fail. |
| `npm run lint:styles` | No arbitrary Tailwind values, no physical left/right utilities (RTL), only the 2px and pill radii and the one paper shadow, no glass, no gradient text, no Signal cyan on Paper, never the retired `#1400FF`, no em dashes in Arabic copy. |
| `npm run check` | TypeScript, strictest. |
| `npm run check:dist` | On the built HTML: lang/dir, unique titles, descriptions, absolute canonicals, reciprocal hreflang with x-default, an OG image that exists for every page, alt + width + height on every image, no inline handlers/`style=`/`javascript:`, every internal link resolves, store links match the allow-list, the old fake "live" counter can never return, and budgets (images, CSS, JS, fonts per locale). |
| `npm test` | Playwright: axe WCAG 2.2 AA on every page in both languages, no horizontal overflow at 320/390/768/1024/1440, first-party requests only and no cookies, no CSP violations, security headers, language switch keeps the page, skip link, the language menu, the registered sign on every mention of MoneyGram, the smart download on iPhone/Android/desktop, the falcon ending at rest, the hero headline never hidden behind an entrance, axe inside the pinned scene with full motion, **no purple anywhere** (every computed colour and stylesheet colour on every page, with a self-test), and the forms end to end. Locally: `PW_CHANNEL=msedge npm test` uses an installed browser. |
| Lighthouse CI | Mobile on a 4G profile (9 Mbps, 170 ms RTT, 4× CPU: a mid-tier phone over 4G): LCP ≤ 2.0 s, CLS < 0.02, TBT < 200 ms, page < 500 KB, images < 150 KB, JS < 120 KB, CSS < 40 KB, fonts < 120 KB, zero third parties. |
| `npm run check:launch` | What the company must still supply (see below). Runs on `main` in CI. |

## Before launch

Run `npm run check:launch`. Today its one blocker is form delivery on Vercel: `FORMS_WEBHOOK_URL` (+ `FORMS_WEBHOOK_SECRET`) and/or `RESEND_API_KEY` + `FORMS_EMAIL_TO` + `FORMS_EMAIL_FROM`. The rest of its list is recommended (verified countries, minimum cash-out, the Connector commission, ratings, testimonials).

Not on that list: an Arabic translation of the privacy policy and terms. Until there is one, the Arabic pages show the English text, marked as English.

Recommended: Upstash Redis for shared rate limits, Cloudflare Turnstile on the forms, real photography and ratings, and a vector master of the falcon (the current SVG is traced from the 239 px PNG).

## The operations console

An internal Operations Command Center for Shaheen staff lives at the unlisted path in `src/config/admin.ts` (`/x7k9p-dashboard`). It is in no navigation, footer or sitemap and is sent `noindex`; the edge sends anyone without a session cookie to its sign-in page. The protection itself is on the server: every `/api/admin/*` request is checked for a signed session and the role's permission (`src/server/admin`).

- **Sign-in is built**: staff accounts with scrypt-hashed passwords and a second factor (TOTP), signed httpOnly session cookies, lockout after failed attempts, an audit log. Create an account with `npm run admin:add -- --email … --name … --role ADMIN` and paste the two values it prints into Vercel. See [ADMIN_AUTH_INTEGRATION.md](ADMIN_AUTH_INTEGRATION.md).
- **The one thing left to connect** is the Shaheen app's data: `src/server/admin/shaheen-source.ts`, guided by [ADMIN_API_INTEGRATION.md](ADMIN_API_INTEGRATION.md) and [ADMIN_DATA_REQUIREMENTS.md](ADMIN_DATA_REQUIREMENTS.md). Until then, production shows "Waiting for the Shaheen app's data" on each screen.
- `npm run dev`, then `/x7k9p-dashboard/sign-in`: in development, with no `ADMIN_ACCOUNTS`, the server accepts the demo accounts in `src/admin/mock/admins.ts` and serves generated **demo data**, stamped "Mock data". A deployment shows the same demo with `ADMIN_DEMO=true`. Once `connected` is set to `true` in `shaheen-source.ts`, the demo is switched off everywhere. *Profile & settings → Test a state* shows every screen's loading, empty and error states.
- Screens: `src/pages/x7k9p-dashboard/`, `src/components/admin/`, `src/admin/`; server: `src/server/admin/` and `src/pages/api/admin/[...path].ts`; styles: `src/admin/styles/admin.css`, built from the site's tokens. Tests: `npx playwright test --project=admin`.

## Deploying on Vercel

Import the repository; the Astro preset runs `npm run build`, which also writes the security headers and the `/download` routing into `.vercel/output/config.json` (`scripts/postbuild.mjs`). Preview deployments are automatically `noindex`. Every legacy URL (`/about`, `/home-arabic`, `/privacy-policy-ar`, `/blog/<slug>` …) redirects into the new tree (`src/config/redirects.mjs`).

Each release is a git tag (`v1.2.0`) with its entry in **`CHANGELOG.md`**. To go back to one, promote its deployment again in Vercel.

## Technical decisions

- **CSP is hash-based, per page, as a header** — Astro computes the hashes and the Vercel adapter sends them. A `nonce-{NONCE}` placeholder in a static `vercel.json` would never be substituted and would block every script.
- **HSTS `includeSubDomains; preload` is behind a flag** (`src/config/headers.mjs`): it cannot be withdrawn for two years, so confirm every subdomain serves HTTPS first.
- **`line-strong` border is 50% navy**: 32% would composite to ~2.2:1 and fail WCAG 1.4.11. The token build proves 3.52:1.
- **Smallest button is 44 px**, the minimum touch target.
- **Hero**: the falcon, one slogan and one smart button; the evidence row appears when its facts exist.
- **No persona photos, no invented app screens.** The app appears as real stills from a screen recording of the app (`src/assets/app/`) or rebuilt in HTML from its screenshots, with one consistent set of example amounts. Real photography can be added through `src/components/media/Photo.astro` (AVIF/WebP, sizes, dimensions enforced).
- **Analytics is off by default** and cookieless when enabled (`PUBLIC_ANALYTICS_*`), so no consent banner is needed.

## Scripts that touch brand files

`scripts/brand/trace-logo.mjs` (falcon PNG → SVG, needs `npx -p potrace@2`), `npm run icons` (favicons and app icons from the SVG), `npm run media` (the press-kit files in `public/media/`), `npm run fonts` (vendors and subsets the web fonts; English pages load 4 files / 76.8 KB, Arabic 4 files / 84.5 KB). Original downloads are kept in `brand-source/`.
