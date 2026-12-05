import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('requires credentials, discourages indexing and has no enquiry endpoint', async ({ request }) => {
  const unauthorised = await request.get('/');
  expect(unauthorised.status()).toBe(401);
  expect(unauthorised.headers()['www-authenticate']).toContain('Basic');
  expect(unauthorised.headers()['x-robots-tag']).toContain('noindex');

  const headers = { Authorization: 'Basic ' + Buffer.from('preview-test:fixture-password').toString('base64') };
  const home = await request.get('/', { headers });
  expect(home.ok()).toBeTruthy();
  expect(home.headers()['cache-control']).toContain('no-store');
  expect(home.headers()['x-robots-tag']).toContain('noindex');
  const robots = await request.get('/robots.txt', { headers });
  expect(await robots.text()).toContain('Disallow: /');
  const missing = await request.get('/poetry/unpublished', { headers });
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('A missing page');
  expect((await request.post('/api/enquiries', { headers })).status()).toBe(404);
});

test.describe('authenticated preview', () => {
  test.use({ httpCredentials: { username: 'preview-test', password: 'fixture-password' } });

  test('reflows the home, library, reading and enquiry pages', async ({ page, browserName }, testInfo) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ['/', '/poetry', '/poetry/reading-sample', '/contact']) {
        const response = await page.goto(path);
        expect(response?.status(), path).toBe(200);
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width);
        if (browserName === 'chromium' && [390, 1440].includes(width) && ['/', '/poetry/reading-sample'].includes(path)) {
          if (path === '/') {
            const sections = await page.locator('.landing > section, .site-footer').all();
            expect(sections).toHaveLength(9);
            for (const [index, section] of sections.entries()) {
              await section.scrollIntoViewIfNeeded();
              const loaded = await section.locator('img').evaluateAll(async (images) => {
                await Promise.all((images as HTMLImageElement[]).map((image) => image.decode()));
                return images.length;
              });
              if ([0, 1, 2, 4, 5, 6].includes(index)) expect(loaded).toBeGreaterThan(0);
              await section.screenshot({ path: testInfo.outputPath(`section-${index + 1}-${width}.png`) });
            }
          }
          const name = `${path === '/' ? 'home' : 'reading'}-${width}.png`;
          await page.screenshot({ path: testInfo.outputPath(name), fullPage: true });
        }
      }
    }
    await expect(page.getByRole('textbox', { name: 'Name', exact: true })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Send enquiry' })).toBeDisabled();
  });

  test('supports keyboard navigation and preserves the sample layout', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const skipLink = page.getByRole('link', { name: 'Skip to content' });
    // The Windows WebKit runner skips links in its default tab order.
    if (browserName === 'webkit') await skipLink.focus();
    else await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('main')).toBeFocused();
    const menu = page.getByRole('button', { name: 'Menu' });
    await menu.focus();
    await page.keyboard.press('Enter');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav).toBeVisible();
    const homeLink = nav.getByRole('link', { name: 'Home' });
    if (browserName === 'webkit') await homeLink.focus();
    else await page.keyboard.press('Tab');
    await expect(homeLink).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(nav).toBeHidden();

    await menu.click();
    await nav.getByRole('link', { name: 'Poetry' }).click();
    await expect(page).toHaveURL(/#written-word$/);
    await expect(nav).toBeHidden();
    await page.getByRole('link', { name: 'Read the full sample' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('A reading sample');
    const stanzas = page.locator('.verse p');
    await expect(stanzas).toHaveCount(3);
    await expect(stanzas.nth(1)).toHaveCSS('white-space', 'pre-wrap');
    expect(await stanzas.nth(1).textContent()).toContain('\n    [An indented line');
    await page.getByRole('link', { name: 'Back to the library' }).click();
    await expect(page).toHaveURL(/\/poetry$/);
  });

  test('loads editorial assets and passes automated accessibility checks', async ({ page }) => {
    await page.goto('/');
    const image = page.locator('.hero-portrait picture img');
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => [...document.fonts].some((font) => font.family.includes('Cormorant Garamond') && font.status === 'loaded'))).toBe(true);

    for (const path of ['/', '/about', '/poetry', '/poetry/reading-sample', '/reflections', '/contact', '/privacy', '/unavailable']) {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations, path).toEqual([]);
    }
  });
  test('selects responsive hero artwork and defers lower media', async ({ browser }) => {
    for (const [width, variant] of [[390, 'mobile'], [1440, 'desktop']] as const) {
      const page = await browser.newPage({
        viewport: { width, height: 844 },
        httpCredentials: { username: 'preview-test', password: 'fixture-password' },
      });
      const imageRequests: string[] = [];
      page.on('request', (request) => {
        if (request.resourceType() === 'image') imageRequests.push(request.url());
      });
      await page.goto('/');
      const hero = page.locator('.hero-portrait img');
      await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.currentSrc))
        .toContain(`hero-${variant}.webp`);
      expect(imageRequests.filter((url) => /hero-(mobile|desktop)\.webp/.test(url))).toHaveLength(1);
      expect(imageRequests.some((url) => url.includes('nature-valley'))).toBe(false);
      await page.close();
    }
  });

  test('operates gallery, creative controls and enquiry preview', async ({ page }) => {
    await page.goto('/');
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const carousel = page.getByRole('group', { name: 'Creative disciplines' });
    await carousel.getByRole('button', { name: 'Next creative discipline' }).click();
    const discipline = carousel.getByRole('button', { name: 'Theatre & Performance' });
    await expect(discipline).toHaveAttribute('aria-pressed', 'true');
    await discipline.press('ArrowRight');
    await expect(carousel.getByRole('button', { name: 'Community & Culture' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'Nature', exact: true }).click();
    const photos = page.getByRole('link', { name: /Enlarge photograph/ });
    await expect(photos).toHaveCount(2);
    await expect.poll(() => photos.first().locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    const first = photos.first();
    await first.click();
    const viewer = page.getByRole('dialog', { name: 'Photograph viewer' });
    await expect(viewer).toBeVisible();
    await expect(viewer.getByRole('button', { name: 'Close photograph viewer' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(viewer.getByRole('img')).toHaveAccessibleName(/Wildflowers/);
    await page.keyboard.press('Escape');
    await expect(viewer).toBeHidden();
    await expect(first).toBeFocused();

    await page.getByLabel('Full name').fill('Demo Reader');
    await page.getByLabel('Email address').fill('reader@example.test');
    await page.getByLabel('Enquiry category').selectOption('General Enquiry');
    await page.getByLabel('Message').fill('Sample enquiry');
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByText('Demo check complete. No enquiry was sent.')).toBeVisible();
    const socials = page.getByRole('navigation', { name: 'Social media' });
    await expect(socials.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/in\/folasadefasoyiro/);
    await expect(socials.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', /instagram\.com\/written_from_theheart_sade/);
    expect(errors).toEqual([]);
  });
});

