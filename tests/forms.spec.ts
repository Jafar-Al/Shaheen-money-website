import { test, expect } from '@playwright/test';

/**
 * Forms against `astro dev` (serverless routes run there). In dev, with no
 * delivery sink configured, a valid submission is accepted and only the
 * field names are logged.
 */
test('a link can choose the contact topic in advance', async ({ page }) => {
  await page.goto('/en/contact?topic=partnership');
  await expect(page.locator('input[name="topic"][value="partnership"]')).toBeChecked();
});

test('Arabic contact form shows Arabic errors', async ({ page }) => {
  await page.goto('/ar/contact');
  await page.getByRole('button', { name: 'ابعت الرسالة' }).click();
  await expect(page.locator('#f-name-error')).toContainText('هذا الحقل مطلوب');
  await expect(page.locator('#f-email')).toHaveAttribute('dir', 'ltr');
});

test('the endpoint rejects unknown fields and cross-site posts', async ({ request }) => {
  const tampered = await request.post('/api/forms/contact', {
    headers: { Accept: 'application/json', Origin: 'http://localhost:4322' },
    form: {
      locale: 'en',
      topic: 'support',
      name: 'A',
      email: 'a@example.com',
      message: 'hello',
      consent: 'yes',
      isAdmin: 'true',
    },
  });
  expect(tampered.status()).toBe(400);

  const crossSite = await request.post('/api/forms/contact', {
    headers: { Accept: 'application/json', Origin: 'https://evil.example', 'Sec-Fetch-Site': 'cross-site' },
    form: { locale: 'en' },
  });
  expect(crossSite.status()).toBe(403);
});

test('the endpoint only accepts POST', async ({ request }) => {
  const response = await request.get('/api/forms/contact');
  expect(response.status()).toBe(405);
});
