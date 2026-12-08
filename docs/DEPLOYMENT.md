# Deployment

The steps below are in order. Steps 1 to 3 are required for launch; 4 to 6 are
recommended. The checklist at the end is the short version.

---

## 1. Run it locally

```bash
npm ci               # installs the exact versions in package-lock.json
npm run dev          # http://localhost:4321/en (the forms work here without any setup)
npm run verify       # every check the CI runs: lint, types, build, output checks, tests
```

Node 22.12 or newer (`.nvmrc`). Nothing needs a `.env` to run or build; copy
`.env.example` to `.env` only to try a service locally.

In development the forms accept submissions and print the field names to the
terminal; nothing is sent anywhere until step 3.

## 2. Deploy on Vercel and connect the domain

1. Vercel → **Add New → Project** → import this GitHub repository.
2. Leave the defaults: framework **Astro**, build command `npm run build`,
   no output directory. Node.js version 22.x (Project → Settings → Build and Deployment).
3. Deploy. The build also writes the security headers, the content security
   policy, the `/download` routing and the legacy redirects
   (`scripts/postbuild.mjs`), so nothing needs adding in `vercel.json`.
4. Project → Settings → **Domains**: add `shaheen.money` and `www.shaheen.money`,
   set the DNS records Vercel shows at the domain registrar, and make `www`
   redirect to `shaheen.money` (the canonical address in `astro.config.mjs`).
5. Preview deployments are `noindex` automatically; only production is indexed.

Every push to `main` deploys to production; every other branch gets a preview
URL. The CI (`.github/workflows/ci.yml`) runs all the checks on each push and
pull request.

## 2b. Deploy on cPanel (the current host)

> **بالعربي:** الموقع حالياً على cPanel. شغّل `npm run build:cpanel`، وارفع ملف
> `release/cpanel/shaheen-money-public_html.zip` على `public_html` وفكّه **فوق** الملفات القديمة
> (ولازم ملف `.htaccess` يتبدّل). إعدادات الفورمز بملف `shaheen-forms-config.php` **فوق** `public_html` مش جوّاته.

`shaheen.money` is served by a cPanel (Apache + PHP) host. The same build runs
there; `scripts/build-cpanel.mjs` translates the Vercel routing into Apache:

```bash
npm run build:cpanel   # builds, then writes release/cpanel/
```

`release/cpanel/` holds:

- `public_html/` and the same thing zipped as `shaheen-money-public_html.zip`:
  the site, plus a generated `.htaccess` (security headers, every page's
  content security policy, legacy redirects, `/download`, the 404 page, clean
  URLs, HTTPS and bare-domain redirects) and `api/forms/forms.php`, a PHP port
  of `src/lib/forms/` that serves `/api/forms/contact` and `/api/forms/business`.
- `shaheen-forms-config.example.php`: the forms' secrets template.

To deploy:

0. Find the site's folder: cPanel → **Domains** → the **Document Root** shown
   for `shaheen.money`. It is `public_html` if shaheen.money is the account's
   main domain, or a folder inside it (often `public_html/shaheen.money`) if it
   was added as an addon domain. "The site folder" below means that folder.
1. cPanel → File Manager → the site folder. Delete everything in it **except**
   `.well-known` and `cgi-bin` (turn on **Settings → Show Hidden Files** first
   so the old `.htaccess` is visible and gets replaced). If the site folder is
   inside `public_html`, touch nothing outside it: `public_html` itself then
   belongs to another site.
2. Upload `shaheen-money-public_html.zip` into the site folder, **Extract** it,
   then delete the zip.
3. Select every folder → **Permissions** → `755`; files are `644`. A folder
   that is not `755` answers **403 Forbidden** for every page inside it.
4. First time only: copy `shaheen-forms-config.example.php` to the cPanel
   home folder `/home/<user>/` (the one that contains `public_html`, in both
   setups), rename it
   `shaheen-forms-config.php`, fill in the values from step 3 below, and set
   it to `600`. Never put it inside `public_html`.
5. cPanel → **MultiPHP Manager**: PHP 7.4 or newer for the domain.
6. Check: open `/en/legal/privacy`, `/download`, `/blog/syria-rising` and a
   made-up URL (should show the site's 404 page), then send one test message
   from `/en/contact`.

The Operations Command Center (`/x7k9p-dashboard`, `/api/admin`) is **not**
part of this package: its API needs a Node server, which cPanel shared hosting
does not run. Both paths answer 404 here. Host the console separately (Vercel,
or a Node host) if it is needed.

Never edit files on the server: `.htaccess` is generated from the build, and
`forms.php` is copied from `deploy/cpanel/`. Change the source and rebuild.
When the TypeScript form rules in `src/lib/forms/` change, mirror them in
`deploy/cpanel/forms.php`.

## 3. Make the forms deliver (the one launch blocker)

The contact form posts to `/api/forms/contact` (`src/pages/api/forms/`,
`src/lib/forms/`). In production, until a delivery method is set, it answers
"temporarily unavailable" so that no message is silently lost. Set **one or both** of the
following in Vercel → Project → Settings → **Environment Variables**
(Production), then **redeploy**.

### Option A: by email, with Resend

1. Create an account at resend.com and add the domain `shaheen.money`.
   Put the DNS records it gives (SPF, DKIM) at the registrar and wait until
   Resend shows the domain as verified.
2. Create an API key with "sending access" only.
3. Set:

| Variable | Example | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | `re_…` | the key from step 2 |
| `FORMS_EMAIL_FROM` | `Shaheen Money <forms@shaheen.money>` | must be on the verified domain |
| `FORMS_EMAIL_TO` | `hello@shaheen.money` | the team inbox that receives submissions |

Each submission arrives as a plain-text email, subject
`[shaheen.money] Contact form: …`, with **Reply-To** set to the visitor's email so the team can answer directly.
The recipient is fixed on the server; a visitor can never choose it.

### Option B: to a webhook (CRM, helpdesk, Slack, Make, Zapier)

| Variable | Notes |
| --- | --- |
| `FORMS_WEBHOOK_URL` | an HTTPS endpoint that accepts a JSON `POST` and answers 2xx |
| `FORMS_WEBHOOK_SECRET` | a long random string (for example `openssl rand -hex 32`); strongly recommended |

The request body:

```json
{ "kind": "contact", "submittedAt": "2026-10-18T09:30:00.000Z", "data": { "name": "…", "email": "…", "topic": "…", "message": "…" } }
```

With a secret set, two headers let the
receiver check the request came from the site:

- `X-Shaheen-Timestamp`: Unix seconds
- `X-Shaheen-Signature`: `sha256=` + HMAC-SHA256 of `<timestamp>.<raw body>` with the secret

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

function verify(rawBody, timestamp, signature, secret) {
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false; // older than 5 minutes
  const expected = 'sha256=' + createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
  return signature?.length === expected.length && timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}
```

The site waits up to 8 seconds for the webhook. With both options set, a
submission counts as delivered when either one succeeds.

### Test it

After the redeploy, send one message from the contact page in English and one
in Arabic, and confirm both arrive. Then run
`npm run check:launch` with the same variables set in your shell: the blocker should be
gone.

## 4. Recommended services

| Service | Variables | What it does |
| --- | --- | --- |
| **Upstash Redis** (free tier is enough) | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Shares the forms' rate limit across Vercel's serverless instances. Without it each instance counts on its own, which is weaker against floods. Create a Redis database at upstash.com and copy the **REST** URL and token. |
| **Cloudflare Turnstile** | `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Bot protection on the contact form, without puzzles for real people. In Cloudflare → Turnstile, add a widget for `shaheen.money` (managed mode). The form's CSP allows Turnstile automatically. |
| **Cookieless analytics** (e.g. Plausible) | `PUBLIC_ANALYTICS_SCRIPT_SRC`, `PUBLIC_ANALYTICS_DOMAIN` | Visit counts with no cookies, so no consent banner is needed. The script's origin is added to the CSP at build time. Proxying it through the site's own domain is better for privacy and ad blockers. |

Variables starting with `PUBLIC_` are baked into the pages at build time:
change them, then redeploy. All the others are read on the server, and Vercel
also applies them only to new deployments, so **redeploy after any change**.

`PUBLIC_SHOW_CONTENT_GAPS=true` (preview deployments only, never production)
shows dashed "content needed" markers where a fact is missing.

## 5. Content the company still has to supply

`npm run check:launch` lists every missing fact and where it appears. A page
without a fact hides that section; it is never filled with a placeholder.
Facts go into `src/data/facts.ts`, each with its source and date.

Settings to confirm before launch:

- a monitored `security@shaheen.money` mailbox for `/.well-known/security.txt`
  (`src/config/site.ts`);
- the App Store link's campaign token "Empowch W Arabic" (`src/config/site.ts`);
- `HSTS_COVER_SUBDOMAINS` in `src/config/headers.mjs`: switch it on **only**
  after every subdomain serves HTTPS, because browsers remember it for two years;
- the example corridors on the globe (`src/data/network-map.ts`);
- an Arabic translation of the privacy policy and terms (`src/content/legal/ar/`);
  until then the Arabic pages show the English text, marked as English.

## 6. Keeping it healthy

- Run `npm run verify` before every push; the CI runs the same checks and
  blocks a broken change.
- **Dependencies:** install with `npm ci` and keep `package-lock.json`.
  Do not run `npm audit fix` without testing a preview deployment first:
  `@astrojs/vercel` 11.0.13 broke the serverless functions, so the lockfile
  holds 11.0.11, and `overrides` in `package.json` pin patched versions of
  three build-time packages. After any dependency update, send a form on a
  preview deployment before merging.
- The design rules (colours, type, motion, RTL) are in
  [DESIGN.md](DESIGN.md); `npm run tokens` and `npm run lint:styles`
  enforce them.

---

## Launch checklist

- [ ] `npm ci && npm run verify` passes locally
- [ ] Project imported on Vercel, Node 22.x
- [ ] `shaheen.money` and `www` connected; `www` redirects to the bare domain
- [ ] Form delivery set (Resend and/or webhook), redeployed
- [ ] Two test messages received (English and Arabic)
- [ ] Upstash Redis set (recommended)
- [ ] Turnstile set (recommended)
- [ ] Analytics set, if wanted
- [ ] `npm run check:launch` shows no blockers
- [ ] Missing facts from `npm run check:launch` sent to the company, and filled in as they arrive
- [ ] `security@shaheen.money` exists and is monitored
