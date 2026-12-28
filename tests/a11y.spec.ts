import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { allPaths, setCores } from './pages';

/**
 * axe-core on every route × both locales; zero violations blocks
 * the merge. WCAG 2.2 AA rule set.
 */
for (const path of allPaths) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const summary = results.violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id} (${v.impact}): ${n.target.join(' ')} — ${n.failureSummary?.split('\n')[1]?.trim() ?? v.help}`),
    );
    expect(summary, summary.join('\n')).toEqual([]);
  });
}

/**
 * The runs above use reduced motion, where the film waits on its poster.
 * Under full motion the film plays; the section must pass with it running.
 */
for (const path of ['/en', '/ar']) {
  test(`axe with full motion, with the film playing: ${path}`, async ({ page }) => {
    await setCores(page, 8);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    await page.locator('[data-film]').scrollIntoViewIfNeeded();
    await expect.poll(() => page.locator('[data-film] video').evaluate((v: HTMLVideoElement) => !v.paused), { timeout: 8000 }).toBe(true);
    // The steps fade in one after another; check them once they have arrived,
    // not halfway through the fade (loops that never end are left running).
    await page.locator('#how').evaluate((el) =>
      Promise.all(
        el
          .getAnimations({ subtree: true })
          .filter((a) => a.effect?.getComputedTiming().endTime !== Infinity)
          .map((a) => a.finished.catch(() => undefined)),
      ),
    );
    const results = await new AxeBuilder({ page })
      .include('#how')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const summary = results.violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id} (${v.impact}): ${n.target.join(' ')} — ${n.failureSummary?.split('\n')[1]?.trim() ?? v.help}`),
    );
    expect(summary, summary.join('\n')).toEqual([]);
  });
}
