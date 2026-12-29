import { test, expect } from '@playwright/test';
import { allPaths, keyPaths, postSlugs, setCores } from './pages';

// ── Layout: no horizontal overflow at any width ─────
for (const width of [320, 390, 768, 1024, 1440]) {
  for (const path of keyPaths) {
    test(`no horizontal overflow at ${width}px: ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

// ── The download button is visible without scrolling on a phone ────────
for (const path of ['/en', '/ar']) {
  test(`hero download button above the fold on a phone: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const box = await page.locator('[data-hero] a[data-smart-download]').boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(844);
  });
}

// ── Privacy: no third-party requests, no cookies ────
for (const path of allPaths) {
  test(`first-party only, no cookies: ${path}`, async ({ page, context }) => {
    const foreign: string[] = [];
    page.on('request', (r) => {
      const url = new URL(r.url());
      if (!['localhost', '127.0.0.1'].includes(url.hostname) && url.protocol.startsWith('http')) foreign.push(r.url());
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(foreign).toEqual([]);
    expect(await context.cookies()).toEqual([]);
  });
}

// ── CSP: nothing on any page is blocked ─────────────────────────────────
for (const path of allPaths) {
  test(`no CSP violations or script errors: ${path}`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error' && /Content Security Policy|Refused to/i.test(m.text())) problems.push(m.text());
    });
    page.on('pageerror', (e) => problems.push(e.message));
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(problems).toEqual([]);
  });
}

// ── Security headers reach the browser ──────────────────────────────────
test('security headers on pages', async ({ request }) => {
  const response = await request.get('/en');
  const h = response.headers();
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-frame-options']).toBe('DENY');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['strict-transport-security']).toContain('max-age=63072000');
});

// ── Locale switching keeps the page ─────────────────────────
test('language switch keeps the current page, from the header and from the footer', async ({ page }) => {
  await page.goto('/en/about');
  await page.locator('footer [data-lang-menu] summary').click();
  await page.locator('footer a[hreflang="ar"]').click();
  await expect(page).toHaveURL(/\/ar\/about$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.locator('header.site-header [data-lang-menu] summary').click();
  await page.locator('header.site-header a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/en\/about$/);
});

test('the Arabic logo stays in Arabic', async ({ page }) => {
  await page.goto('/ar/security');
  await page.locator('header a[aria-label]').first().click();
  await expect(page).toHaveURL(/\/ar$/);
});

// ── Keyboard ────────────────────────────────────────────────────────────
test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/en/security');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('the language menu names every language, and closes on Escape and on a click elsewhere', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  const menu = page.locator('header.site-header [data-lang-menu]');
  const pill = menu.locator('summary');
  const list = menu.locator('.lang-list');
  await expect(list).toBeHidden();
  await pill.focus();
  await page.keyboard.press('Enter');
  await expect(list).toBeVisible();
  await expect(list.getByRole('listitem')).toHaveText(['English', 'العربية']);
  await expect(list.locator('[aria-current="true"]')).toHaveText('English');
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(pill).toBeFocused();
  await pill.click();
  await expect(list).toBeVisible();
  await page.mouse.click(20, 500);
  await expect(list).toBeHidden();
});

for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [320, 640],
] as const) {
  for (const locale of ['en', 'ar'] as const) {
    test(`the header is the logo, the language and one action, all on screen: ${locale} ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(`/${locale}`);
      const header = page.locator('header.site-header');
      await expect(header.locator('nav')).toHaveCount(0);
      const parts = [header.locator('.header-home'), header.locator('.lang-pill'), header.locator('.header-cta')];
      const boxes = [];
      for (const part of parts) {
        await expect(part).toBeVisible();
        const box = (await part.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        boxes.push(box);
      }
      boxes.sort((a, b) => a.x - b.x);
      for (let i = 1; i < boxes.length; i++) expect(boxes[i]!.x).toBeGreaterThanOrEqual(boxes[i - 1]!.x + boxes[i - 1]!.width);
      await expect(header.locator('.header-cta')).toHaveAccessibleName(/\S/);
    });
  }
}

// ── One download button that knows the device ───────────────────────────
//
// Three things have to hold on every device, for every download control on
// the page (hero, header, the closing call to action):
//   · an iPhone or iPad goes straight to the App Store;
//   · an Android phone or tablet goes straight to Google Play;
//   · a computer, which cannot know which store its owner's phone uses, goes
//     to the "Get the app" page that shows both: no pop-up, no QR code.
// And with JavaScript off, every one of them still points at /download,
// which the edge resolves by user agent (scripts/postbuild.mjs).

/** Every download control rendered on the homepage. */
const DOWNLOAD_CONTROLS = 'a[data-smart-download]';
const HERO_DOWNLOAD = '[data-hero] a[data-smart-download]';

const IOS_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const IPADOS_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';
const ANDROID_PHONE_UA = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const ANDROID_TABLET_UA = 'Mozilla/5.0 (Linux; Android 14; SM-X910) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const WINDOWS_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

test.describe('on an iPhone', () => {
  test.use({ userAgent: IOS_UA, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test('every download control goes to the App Store, and never names a platform', async ({ page }) => {
    await page.goto('/en');
    const links = page.locator(DOWNLOAD_CONTROLS);
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(links.nth(i)).toHaveAttribute('href', /^https:\/\/apps\.apple\.com\//);
    }
    await expect(page.locator(HERO_DOWNLOAD)).toHaveText(/^\s*Open your free account today\s*$/);
    await expect(page.locator('html')).toHaveAttribute('data-platform', 'ios');
  });
});

test.describe('on an iPad', () => {
  // iPadOS reports itself as a Mac; touch points are what give it away.
  test.use({ userAgent: IPADOS_UA, viewport: { width: 1024, height: 1366 }, hasTouch: true });
  test('the download button goes to the App Store', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('data-platform', 'ios');
    await expect(page.locator(HERO_DOWNLOAD)).toHaveAttribute('href', /^https:\/\/apps\.apple\.com\//);
  });
});

test.describe('on an Android phone', () => {
  test.use({ userAgent: ANDROID_PHONE_UA, viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true });
  test('every download control goes to Google Play, in both languages', async ({ page }) => {
    for (const path of ['/en', '/ar']) {
      await page.goto(path);
      const links = page.locator(DOWNLOAD_CONTROLS);
      const count = await links.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        await expect(links.nth(i)).toHaveAttribute('href', /^https:\/\/play\.google\.com\//);
      }
      await expect(page.locator('html')).toHaveAttribute('data-platform', 'android');
      // The same plain label as everywhere else: the button never says Android.
      await expect(page.locator(HERO_DOWNLOAD)).toHaveText(path === '/en' ? /^\s*Open your free account today\s*$/ : /^\s*افتح حسابك المجاني اليوم\s*$/);
    }
  });
});

test.describe('on an Android tablet', () => {
  test.use({ userAgent: ANDROID_TABLET_UA, viewport: { width: 1280, height: 800 }, hasTouch: true });
  test('the download button goes to Google Play', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('data-platform', 'android');
    await expect(page.locator(HERO_DOWNLOAD)).toHaveAttribute('href', /^https:\/\/play\.google\.com\//);
  });
});

test.describe('on an Android phone asking for the desktop site', () => {
  // Chrome then reports a Linux desktop, but the screen is still a touchscreen.
  const DESKTOP_MODE_UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  test.use({ userAgent: DESKTOP_MODE_UA, viewport: { width: 980, height: 1800 }, hasTouch: true });
  test('the download button still goes straight to Google Play', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('data-platform', 'android');
    await expect(page.locator(HERO_DOWNLOAD)).toHaveAttribute('href', /^https:\/\/play\.google\.com\//);
  });
});

test.describe('on a computer', () => {
  test.use({ userAgent: WINDOWS_UA, viewport: { width: 1440, height: 900 } });
  test('the download button goes to the page with both stores: no pop-up, no QR code', async ({ page }) => {
    for (const [path, target] of [
      ['/en', '/en/get-the-app'],
      ['/ar', '/ar/get-the-app'],
    ] as const) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-platform', 'desktop');
      const button = page.locator(HERO_DOWNLOAD);
      await expect(button).toHaveAttribute('href', target);
      await button.click();
      await expect(page).toHaveURL(new RegExp(target + '$'));
      // Both stores, and nothing to scan.
      await expect(page.locator('a[data-store="ios"]').first()).toBeVisible();
      await expect(page.locator('a[data-store="android"]').first()).toBeVisible();
      await expect(page.locator('.app-qr, dialog, [id*="qr"]')).toHaveCount(0);
    }
  });
  test('no page carries a QR code or a download dialog', async ({ page }) => {
    for (const path of ['/en', '/ar', '/en/get-the-app', '/ar/get-the-app']) {
      await page.goto(path);
      expect(await page.locator('dialog').count(), path).toBe(0);
      expect(await page.locator('svg[shape-rendering="crispEdges"]').count(), path).toBe(0);
    }
  });
});

test.describe('the store badges show only your store on a phone', () => {
  test.describe('iPhone', () => {
    test.use({ userAgent: IOS_UA, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    test('App Store only', async ({ page }) => {
      await page.goto('/en/get-the-app');
      // The page's badges and the footer's: all of them the App Store's, none Google Play's.
      expect(await page.locator('a[data-store="ios"]:visible').count()).toBeGreaterThan(0);
      await expect(page.locator('a[data-store="android"]:visible')).toHaveCount(0);
    });
  });
  test.describe('Android', () => {
    test.use({ userAgent: ANDROID_PHONE_UA, viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true });
    test('Google Play only', async ({ page }) => {
      await page.goto('/ar/get-the-app');
      expect(await page.locator('a[data-store="android"]:visible').count()).toBeGreaterThan(0);
      await expect(page.locator('a[data-store="ios"]:visible')).toHaveCount(0);
    });
  });
});

test.describe('the button reads the same on every device', () => {
  for (const [name, userAgent] of [
    ['iPhone', IOS_UA],
    ['Android phone', ANDROID_PHONE_UA],
    ['computer', WINDOWS_UA],
  ] as const) {
    test(`${name}: no platform named, same hero label`, async ({ browser }) => {
      const context = await browser.newContext({ userAgent });
      const page = await context.newPage();
      await page.goto('http://localhost:4321/en');
      const labels = await page.locator(DOWNLOAD_CONTROLS).allInnerTexts();
      expect(labels.length).toBeGreaterThan(0);
      // Every control (the header's "Get the app" included) is platform-free.
      for (const label of labels) expect(label, 'a download control names a platform').not.toMatch(/iphone|android|ipad|app store|google play/i);
      await expect(page.locator(HERO_DOWNLOAD)).toHaveText(/^\s*Open your free account today\s*$/);
      await context.close();
    });
  }
});

test.describe('with JavaScript turned off', () => {
  test.use({ javaScriptEnabled: false });
  test('every download control still points at the universal /download link', async ({ page }) => {
    for (const [path, expected] of [
      ['/en', '/download'],
      ['/ar', '/ar/download'],
    ] as const) {
      await page.goto(path);
      const links = page.locator(DOWNLOAD_CONTROLS);
      const count = await links.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) await expect(links.nth(i)).toHaveAttribute('href', expected);
    }
  });
});

test('the edge sends /download to the right store by user agent', async ({ playwright }) => {
  const cases: Array<[string, string, RegExp]> = [
    ['/download', IOS_UA, /^https:\/\/apps\.apple\.com\//],
    ['/download', ANDROID_PHONE_UA, /^https:\/\/play\.google\.com\//],
    ['/en/download', IOS_UA, /^https:\/\/apps\.apple\.com\//],
    ['/ar/download', ANDROID_PHONE_UA, /^https:\/\/play\.google\.com\//],
    ['/download', WINDOWS_UA, /^\/en\/get-the-app$/],
    ['/ar/download', WINDOWS_UA, /^\/ar\/get-the-app$/],
  ];
  for (const [path, ua, expected] of cases) {
    const api = await playwright.request.newContext({
      baseURL: 'http://localhost:4321',
      extraHTTPHeaders: { 'User-Agent': ua },
    });
    const response = await api.get(path, { maxRedirects: 0 });
    expect(response.status(), `${path} with ${ua.slice(0, 24)}`).toBe(302);
    expect(response.headers()['location'], `${path} with ${ua.slice(0, 24)}`).toMatch(expected);
    // A per-device answer must never be cached by a shared cache.
    expect(response.headers()['vary']).toContain('User-Agent');
    await api.dispose();
  }
});

// ── MoneyGram is a registered trademark: every mention carries the sign ──
test('every mention of MoneyGram carries the registered sign', async ({ page }) => {
  for (const path of ['/en', '/ar', '/en/about', '/ar/about', '/en/contact', '/ar/contact', '/en/media', '/ar/media', '/en/security', '/ar/security', '/en/legal/privacy', '/ar/legal/privacy']) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    const bare = await page.evaluate(() => {
      const said = [document.body.textContent ?? '', document.title, ...[...document.querySelectorAll('[alt], [aria-label]')].map((e) => `${e.getAttribute('alt') ?? ''} ${e.getAttribute('aria-label') ?? ''}`)];
      return said.flatMap((t) => t.match(/.{0,30}MoneyGram(?!®).{0,20}/g) ?? []);
    });
    expect(bare, path).toEqual([]);
  }
});

// ── The main pages are all there, and linked ─────────────
test('the main pages are linked from the footer; the home page is the logo', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en');
  const footer = page.locator('footer.site-footer');
  for (const name of ['About', 'Blog', 'Contact']) {
    await expect(footer.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await expect(page.locator('header a[href="/en"]').first()).toBeVisible();
  for (const path of ['/en/about', '/en/contact', '/en/media', '/ar/about', '/ar/contact', '/ar/media']) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
  }
});

// ── The blog: in the footer, in both languages, with its sources ────────────
test('the blog is linked from the footer only, and lists every post in both languages', async ({ page }) => {
  for (const locale of ['en', 'ar']) {
    await page.goto(`/${locale}`);
    await expect(page.locator(`footer.site-footer a[href="/${locale}/blog"]`)).toHaveCount(1);
    await expect(page.locator(`header.site-header a[href="/${locale}/blog"]`)).toHaveCount(0);
    await page.goto(`/${locale}/blog`);
    const links = await page.locator(`main a[href^="/${locale}/blog/"]`).evaluateAll((as) => as.map((a) => a.getAttribute('href')!.split('/').pop()!));
    expect(links.sort(), locale).toEqual([...postSlugs].sort());
  }
});

for (const slug of postSlugs) {
  test(`the post has its sources, and its twin in the other language: ${slug}`, async ({ page }) => {
    await page.goto(`/en/blog/${slug}`);
    const sources = await page.locator('.post-sources a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(sources.length).toBeGreaterThan(0);
    await page.locator('header.site-header [data-lang-menu] summary').click();
    await page.locator('header.site-header a[hreflang="ar"]').click();
    await expect(page).toHaveURL(new RegExp(`/ar/blog/${slug}$`));
    const twin = await page.locator('.post-sources a').evaluateAll((as) => as.map((a) => a.getAttribute('href')?.replace('/ar/', '/en/')));
    expect(twin).toEqual(sources);
    // The number keeps to its own edge, clear of the name, in Arabic too.
    const gap = await page.locator('.post-sources li').first().evaluate((li) => {
      const box = (selector: string) => li.querySelector(selector)!.getBoundingClientRect();
      return box('.post-source-n').left - box('a').right;
    });
    expect(gap).toBeGreaterThan(8);
  });
}

test('a shared post links to the address the reader is on', async ({ page, baseURL }) => {
  const path = `/ar/blog/${postSlugs[0]}`;
  await page.goto(path);
  const here = new URL(path, baseURL).href;
  await expect(page.locator('[data-share-network]')).toHaveCount(3);
  for (const href of await page.locator('[data-share-network]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href))) {
    expect(decodeURIComponent(href)).toContain(here);
  }
});

for (const [width, height] of [
  [667, 375],
  [844, 390],
  [932, 430],
] as const) {
  for (const locale of ['en', 'ar'] as const) {
    test(`a phone on its side: no names, and the headline clear of the falcon: ${locale} ${width}x${height}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height });
      await page.goto(`/${locale}`);
      const hero = await page.evaluate(() => {
        const falcon = document.querySelector('.hero-falcon')!.getBoundingClientRect();
        return {
          names: [...document.querySelectorAll('.hero-art text, .hero-pins text')].filter((t) => t.getClientRects().length > 0).length,
          over: [...document.querySelectorAll('#hero-title .hero-line-inner')].filter((line) =>
            [...line.getClientRects()].some((r) => r.right > falcon.left && r.left < falcon.right && r.bottom > falcon.top && r.top < falcon.bottom),
          ).length,
        };
      });
      expect(hero).toEqual({ names: 0, over: 0 });
    });
  }
}

test('every page ends on the plume, clear of the words, the links and the icons', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[1440, 900], [1024, 768], [820, 1180], [390, 844], [320, 640]] as const) {
    await page.setViewportSize({ width, height });
    for (const path of ['/en', '/ar', '/en/about', '/ar/blog/who-holds-your-money']) {
      await page.goto(path);
      const plume = page.locator('footer.site-footer .footer-plume');
      await expect(plume, path).toHaveCount(1);
      await expect(plume).toHaveAttribute('aria-hidden', 'true');
      const under = await page.evaluate(() => {
        const svg = document.querySelector<SVGSVGElement>('.footer-plume')!;
        const m = svg.getScreenCTM()!;
        // The ends of every barb, and points along the shaft.
        const ends = [...svg.querySelector('.plume-barbs')!.getAttribute('d')!.matchAll(/M([-\d.]+) ([-\d.]+)Q[-\d.]+ [-\d.]+ ([-\d.]+) ([-\d.]+)/g)].flatMap(
          (b) => [new DOMPoint(+b[1]!, +b[2]!), new DOMPoint(+b[3]!, +b[4]!)],
        );
        const points = ends.map((p) => p.matrixTransform(m));
        return [...document.querySelectorAll('.footer-inner :is(a, p, h2, summary, button)')]
          .filter((el) => {
            const r = document.createRange();
            r.selectNodeContents(el);
            // An icon link is its circle; its name is only there for a screen reader.
            return (el.matches('.social') ? [el.getBoundingClientRect()] : [...r.getClientRects()]).some((box) =>
              points.some((p) => p.x > box.left && p.x < box.right && p.y > box.top && p.y < box.bottom),
            );
          })
          .map((el) => (el.getAttribute('class') ?? el.tagName) + ' ' + el.textContent!.trim().slice(0, 30));
      });
      expect(under, `${path} at ${width}`).toEqual([]);
    }
  }
});

test('the feather with the falcon\'s head is lit for Accessibility', async ({ page }) => {
  for (const [locale, name] of [['en', 'Accessibility'], ['ar', 'سهولة الوصول']] as const) {
    await page.goto(`/${locale}/about`);
    // The head is the feather that reaches lowest in the mark, to the beak.
    const lit = await page.locator('.value').evaluateAll((items) =>
      items.map((li) => {
        const box = li.querySelector<SVGPathElement>('.value-one')!.getBBox();
        return { name: li.querySelector('.value-name')!.textContent!.trim(), foot: box.y + box.height };
      }),
    );
    expect(lit).toHaveLength(6);
    expect(lit.sort((a, b) => b.foot - a.foot)[0]?.name).toBe(name);
  }
});

test('the founder\'s talk asks nothing of YouTube until it is played, and stops where his story ends', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => {
    if (/youtube|ytimg|googlevideo/.test(new URL(r.url()).hostname)) asked.push(r.url());
  });
  // A stand-in for the player: it says where it is when asked, as YouTube's does.
  const stub = `<script>window.say = (currentTime) => parent.postMessage(JSON.stringify({ info: { currentTime } }), '*');
    addEventListener('message', () => say(10), { once: true });</script>`;
  await page.route(/youtube/, (route) => route.fulfill({ status: 200, contentType: 'text/html', body: stub }));
  for (const locale of ['en', 'ar']) {
    const response = await page.goto(`/${locale}/about`, { waitUntil: 'networkidle' });
    expect(response?.headers()['content-security-policy']).toContain('frame-src https://www.youtube-nocookie.com');
    expect(asked).toEqual([]);
    const play = page.locator('[data-talk-play]');
    const frame = page.locator('iframe.talk-frame');
    await play.click();
    await expect(frame).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/PdzH-MOF97Y\?.*&end=97&/);
    await expect.poll(() => asked.length).toBeGreaterThan(0);
    await expect(play).toBeHidden();
    const inside = await (await frame.elementHandle())!.contentFrame();
    await inside!.evaluate(() => (window as unknown as { say: (t: number) => void }).say(96.4));
    await expect(frame).toHaveCount(0);
    await expect(play).toBeVisible();
    asked.length = 0;
  }
});

test("the old site's posts lead to the blog", async ({ request }) => {
  for (const [from, to] of [
    ['/blog', '/en/blog'],
    ['/blog/value-pillars', '/en/blog'],
    ['/en/blog/trust-travels', '/en/blog'],
    ['/ar/blog/syria-rising', '/ar/blog'],
  ] as const) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(response.headers()['location'], from).toBe(to);
  }
});

test('the pitch deck and the company profile are on Media, in both languages, and are real PDFs', async ({ page, request }) => {
  for (const locale of ['en', 'ar']) {
    await page.goto(`/${locale}/media`);
    const hrefs = await page.locator('a[href$=".pdf"]').evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
    for (const id of ['pitch-deck', 'company-profile']) {
      const href = hrefs.find((h) => h.includes(id) && h.includes(`-${locale}.pdf`));
      expect(href, `${locale}: ${id}`).toBeTruthy();
      const response = await request.get(href!);
      expect(response.status(), href!).toBe(200);
      expect((await response.body()).subarray(0, 5).toString(), href!).toBe('%PDF-');
    }
  }
});

// ── The homepage stays short and simple ─────────────────────────────────
test('the homepage is a short story: the hero and six sections at most', async ({ page }) => {
  for (const path of ['/en', '/ar']) {
    await page.goto(path);
    expect(await page.locator('main > section').count(), path).toBeLessThanOrEqual(7);
  }
});

// ── The film: silent, only while seen, stoppable ────────────────────────
test('the film waits for a press on a low-power device', async ({ page }) => {
  await setCores(page, 4);
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'lite');
  const video = page.locator('[data-film] video');
  await page.locator('[data-film]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await expect(video).toHaveJSProperty('paused', true);
  await page.locator('[data-film-toggle]').click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused), { timeout: 8000 }).toBe(true);
});

test('the film plays by itself while in view, is silent, and stays paused once paused', async ({ page }) => {
  await setCores(page, 8);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en');
  const video = page.locator('[data-film] video');
  await expect(video).toHaveJSProperty('muted', true);
  await expect(video).toHaveJSProperty('paused', true);
  await page.locator('[data-film]').scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused), { timeout: 8000 }).toBe(true);
  const toggle = page.locator('[data-film-toggle]');
  await expect(toggle).toHaveAttribute('aria-label', 'Pause the film');
  await toggle.click();
  await expect(video).toHaveJSProperty('paused', true);
  await expect(toggle).toHaveAttribute('aria-label', 'Play the film');
  // Away and back: a visitor who paused it keeps it paused.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator('[data-film]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await expect(video).toHaveJSProperty('paused', true);
});

test('with reduced motion the film waits for the visitor', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en');
  await page.locator('[data-film]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await expect(page.locator('[data-film] video')).toHaveJSProperty('paused', true);
  await expect(page.locator('[data-film-toggle]')).toHaveAttribute('aria-label', 'Play the film');
});

// ── The hero: an atlas behind the falcon, decorative and calm ───────────
test('the hero atlas is hidden from assistive technology and still under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en');
  await expect(page.locator('[data-hero] .hero-art')).toHaveAttribute('aria-hidden', 'true');
  await page.waitForTimeout(300);
  // Routes, packets and the falcon all go straight to their final frame.
  const running = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter((a) => a.playState === 'running' && ((a.effect as KeyframeEffect | null)?.target as Element | null)?.closest('.hero-art'))
        .length,
  );
  expect(running).toBe(0);
});

// ── The capitals around the falcon: named in the page's language ──────────────
const CAPITALS = {
  en: ['Damascus', 'Beirut', 'Amman', 'Jerusalem', 'Cairo', 'Riyadh', 'Doha', 'Abu Dhabi', 'Dubai'],
  ar: ['دمشق', 'بيروت', 'عمّان', 'القدس', 'القاهرة', 'الرياض', 'الدوحة', 'أبوظبي', 'دبي'],
} as const;
// The map is the same in both languages.
const FAR_CAPITALS = {
  en: ['Rabat', 'Algiers', 'Tunis', 'Abuja', 'N’Djamena', 'Madrid', 'Rome', 'New Delhi', 'Islamabad'],
  ar: ['الرباط', 'الجزائر', 'تونس', 'أبوجا', 'نجامينا', 'مدريد', 'روما', 'نيودلهي', 'إسلام آباد'],
} as const;
// Set on the screen rather than on the map (src/lib/pins.ts).
const PINNED = {
  en: ['Toronto', 'New York', 'Washington', 'Brasília', 'Moscow', 'Beijing', 'Khartoum'],
  ar: ['تورونتو', 'نيويورك', 'واشنطن', 'برازيليا', 'موسكو', 'بكين', 'الخرطوم'],
} as const;
const PIN_NAMES = '.hero-pins .pin .capital-name';
const ARAB = '.atlas-lines.atlas-wide .capital:not(.capital-far) .capital-name';
const FAR = '.atlas-lines.atlas-wide .capital-far .capital-name';

test('the hero map names the nine Arab capitals and the ones further out, in English and in Arabic', async ({ page }) => {
  for (const locale of ['en', 'ar'] as const) {
    await page.goto(`/${locale}`);
    const arab = (await page.locator(ARAB).allTextContents()).map((t) => t.trim());
    expect(arab.sort(), locale).toEqual([...CAPITALS[locale]].sort());
    const far = (await page.locator(FAR).allTextContents()).map((t) => t.trim());
    expect(far.sort(), locale).toEqual([...FAR_CAPITALS[locale]].sort());
    const pinned = (await page.locator(PIN_NAMES).allTextContents()).map((t) => t.trim());
    expect(pinned.sort(), locale).toEqual([...PINNED[locale]].sort());
  }
});

for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
  [1024, 768],
  [768, 1024],
] as const) {
  for (const locale of ['en', 'ar'] as const) {
    test(`the capitals' names are on screen and clear of the headline: ${locale} ${width}x${height}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height });
      await page.goto(`/${locale}`);
      await page.waitForTimeout(400);
      // Each line of the headline, as set: a name may sit beside a short line.
      const lines = await page.locator('#hero-title .hero-line-inner').evaluateAll((els) =>
        els.map((el) => {
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        }),
      );
      expect(lines.length).toBeGreaterThan(0);
      const clear = (box: { x: number; y: number; width: number; height: number }) =>
        lines.every((t) => box.y + box.height <= t.y || box.y >= t.y + t.height || box.x + box.width <= t.x || box.x >= t.x + t.width);
      const names = page.locator(ARAB);
      const count = await names.count();
      expect(count).toBe(9);
      for (let i = 0; i < count; i++) {
        const box = await names.nth(i).boundingBox();
        const label = await names.nth(i).textContent();
        expect(box, label ?? '').not.toBeNull();
        expect(box!.x, `${label} runs off the left edge`).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width, `${label} runs off the right edge`).toBeLessThanOrEqual(width);
        expect(clear(box!), `${label} overlaps the headline`).toBe(true);
      }
      // The capitals further out may run past the edge of a narrow screen
      // (the map runs on past it), but never under the words.
      const far = page.locator(FAR);
      for (let i = 0; i < (await far.count()); i++) {
        // A name the layout hides (an upright tablet drops a few) has no box.
        if (!(await far.nth(i).evaluate((el) => el.getBoundingClientRect().width > 0))) continue;
        const box = await far.nth(i).boundingBox();
        if (!box) continue;
        const label = await far.nth(i).textContent();
        expect(clear(box), `${label} overlaps the headline`).toBe(true);
      }
      // The places set on the screen: fitted on it, clear of the headline,
      // of each other, and each line ending at its dot.
      await expect(page.locator('.hero-pins [data-pins]')).toHaveAttribute('data-laid', '');
      const pins = await page.locator('.hero-pins g.pin').evaluateAll((gs) =>
        (gs as SVGGElement[])
          .map((g) => {
            const t = g.querySelector('text')!.getBoundingClientRect();
            const c = g.querySelector('circle')!.getBoundingClientRect();
            const key = g.getAttribute('data-pin');
            const line = g.ownerSVGElement!.querySelector<SVGPathElement>(`path[data-pin="${key}"]`);
            const end = line && line.getPointAtLength(line.getTotalLength());
            const m = g.ownerSVGElement!.getScreenCTM()!;
            const p = end && new DOMPoint(end.x, end.y).matrixTransform(m);
            return {
              name: g.textContent!.trim(),
              box: { x: t.x, y: t.y, width: t.width, height: t.height },
              dot: { x: c.x + c.width / 2, y: c.y + c.height / 2 },
              end: p && { x: p.x, y: p.y },
            };
          })
          .filter((p) => p.box.width > 0),
      );
      for (const [i, p] of pins.entries()) {
        expect(p.box.x, `${p.name} runs off the left edge`).toBeGreaterThanOrEqual(0);
        expect(p.box.x + p.box.width, `${p.name} runs off the right edge`).toBeLessThanOrEqual(width);
        expect(clear(p.box), `${p.name} overlaps the headline`).toBe(true);
        for (const q of pins.slice(i + 1)) {
          const apart =
            p.box.y + p.box.height <= q.box.y || p.box.y >= q.box.y + q.box.height || p.box.x + p.box.width <= q.box.x || p.box.x >= q.box.x + q.box.width;
          expect(apart, `${p.name} overlaps ${q.name}`).toBe(true);
        }
        if (p.end) expect(Math.hypot(p.end.x - p.dot.x, p.end.y - p.dot.y), `${p.name}'s line ends at its dot`).toBeLessThan(2);
      }
    });
  }
}

// ── On a phone the map names no place, and its lines stay off the words ───────
for (const [width, height] of [
  [360, 640],
  [360, 780],
  [390, 664],
  [390, 844],
  [430, 932],
  [600, 960],
] as const) {
  for (const locale of ['en', 'ar'] as const) {
    test(`a phone's map has lines and no names, clear of the headline: ${locale} ${width}x${height}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height });
      await page.goto(`/${locale}`);
      const map = await page.evaluate(() => {
        const shown = (el: Element) => el.getClientRects().length > 0;
        const words = [...document.querySelectorAll('#hero-title .hero-line-inner')].flatMap((el) => [...el.getClientRects()]);
        const svg = document.querySelector<SVGSVGElement>('.atlas-lines.atlas-tall svg')!;
        const m = svg.getScreenCTM()!;
        const lines = [...svg.querySelectorAll<SVGPathElement>('.route, .spoke')].filter(shown);
        const behind = lines.filter((line) => {
          const length = line.getTotalLength();
          return Array.from({ length: 101 }, (_, i) => line.getPointAtLength((length * i) / 100).matrixTransform(m)).some((p) =>
            words.some((r) => p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom),
          );
        });
        return {
          names: [...document.querySelectorAll('[data-hero] .hero-art text, [data-hero] .hero-pins text')].filter(shown).map((t) => t.textContent!.trim()),
          lines: lines.length,
          behind: behind.map((line) => line.getAttribute('class')),
        };
      });
      expect(map.names).toEqual([]);
      expect(map.lines).toBeGreaterThanOrEqual(10);
      expect(map.behind).toEqual([]);
    });
  }
}

// The beak's tip in the mark's own 240-unit box (falcon.svg).
const BEAK = [205 / 240, 226 / 240] as const;

for (const [width, height, frame] of [
  [1920, 1080, 'wide'],
  [1024, 768, 'wide'],
  [768, 1024, 'wide'],
  [844, 390, 'wide'],
  [390, 844, 'tall'],
  [320, 640, 'tall'],
] as const) {
  test(`the falcon's beak rests on the city its lines start from: ${width}x${height}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('/en');
    const falcon = (await page.locator('.hero-falcon').boundingBox())!;
    const hub = (await page.locator(`.atlas-${frame} .hub-dot`).first().boundingBox())!;
    const beak = { x: falcon.x + falcon.width * BEAK[0], y: falcon.y + falcon.height * BEAK[1] };
    const gap = Math.hypot(hub.x + hub.width / 2 - beak.x, hub.y + hub.height / 2 - beak.y);
    expect(gap).toBeLessThan(falcon.width * 0.03);
  });
}

test('the hero headline is not hidden behind an entrance (it is the LCP)', async ({ page }) => {
  await page.goto('/en');
  const opacity = await page.locator('#hero-title').evaluate((el) => getComputedStyle(el).opacity);
  expect(Number(opacity)).toBe(1);
});

test('hero falcon ends at rest (no leftover transform)', async ({ page }) => {
  await page.goto('/en');
  await page.waitForTimeout(1900);
  const transforms = await page.$$eval('.falcon-stage *', (els) =>
    els.map((el) => getComputedStyle(el).transform).filter((t) => t !== 'none' && t !== 'matrix(1, 0, 0, 1, 0, 0)'),
  );
  expect(transforms).toEqual([]);
});
