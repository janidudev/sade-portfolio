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
    for (const width of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ['/', '/poetry', '/poetry/reading-sample', '/contact']) {
        const response = await page.goto(path);
        expect(response?.status(), path).toBe(200);
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width);
        const overflowingHeadings = await page.locator('h1, h2, h3, h4').evaluateAll((headings) => headings.flatMap((heading) => {
          const bounds = heading.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(heading);
          return [...range.getClientRects()].some(({ left, right }) => left < bounds.left - 2 || right > bounds.right + 2)
            ? [heading.textContent] : [];
        }));
        expect(overflowingHeadings, `${path} headings at ${width}px`).toEqual([]);
        if (path === '/') {
          const labels = await page.locator('.landing > section .chapter-label').allTextContents();
          expect(labels.filter((label) => /^\s*\d+\s*\/|\bpreview\s+\d+\s*$/i.test(label))).toEqual([]);
        }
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
    const read = page.getByRole('button', { name: 'Read the full poem' });
    const preview = page.locator('.poem-excerpt');
    await expect(preview).toContainText('Between the places we have been,');
    await expect(preview).not.toContainText('For home is more than walls and doors,');
    await read.press('Enter');
    const reader = page.getByRole('dialog', { name: 'Where We Belong' });
    await expect(reader).toBeVisible();
    const stanzas = reader.locator('.verse p');
    await expect(stanzas).toHaveCount(2);
    await expect(stanzas.nth(1)).toHaveCSS('white-space', 'pre-wrap');
    expect(await stanzas.nth(1).textContent()).toContain('\nMore than familiar streets and shores.');
    await page.keyboard.press('Escape');
    await expect(reader).toBeHidden();
    await expect(read).toBeFocused();
    const browse = page.getByRole('button', { name: 'Browse poetry samples' });
    await browse.click();
    const samples = page.getByRole('dialog', { name: 'Poetry samples' });
    await expect(samples.getByRole('heading', { name: 'The Quiet Between' })).toBeVisible();
    await expect(samples.getByRole('heading', { name: 'Roots and Wings' })).toBeVisible();
    await samples.getByRole('button', { name: 'Read the full poem' }).click();
    await expect(reader).toBeVisible();
    await reader.getByRole('button', { name: 'Close poetry reader' }).click();
    await expect(browse).toBeFocused();
  });

  test('hydrates the performance anchor before loading the poetry reader', async ({ page }) => {
    const hydrationErrors: string[] = [];
    const capture = (message: string) => {
      if (/hydrat|server.rendered HTML/i.test(message)) hydrationErrors.push(message);
    };
    page.on('pageerror', (error) => capture(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') capture(message.text());
    });

    await page.goto('/#performance');
    await expect(page.locator('.poetry-dialog')).toHaveCount(0);
    const browse = page.getByRole('button', { name: 'Browse poetry samples' });
    await browse.click();
    const reader = page.getByRole('dialog', { name: 'Poetry samples' });
    await expect(reader).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.poetry-dialog')).toHaveCount(0);
    await expect(browse).toBeFocused();
    expect(hydrationErrors).toEqual([]);
  });

  test('loads editorial assets and passes automated accessibility checks', async ({ page }) => {
    await page.goto('/');
    const image = page.locator('.hero-portrait picture img');
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => [...document.fonts].some((font) => font.family.includes('Inter Variable') && font.status === 'loaded'))).toBe(true);

    for (const path of ['/', '/about', '/poetry', '/poetry/reading-sample', '/reflections', '/contact', '/privacy', '/unavailable']) {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations, path).toEqual([]);
    }
  });
  test('selects responsive portrait artwork and defers lower media', async ({ browser }) => {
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
      await expect.poll(() => page.locator('.hero-portrait img').evaluate((image: HTMLImageElement) => image.naturalWidth))
        .toBeGreaterThan(0);
      expect(imageRequests.some((url) => url.includes('nature-valley'))).toBe(false);
      for (const section of ['hero', 'about', 'performance']) {
        const image = page.locator(`.${section}-portrait picture img`);
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
        const selected = await image.evaluate((img: HTMLImageElement) => img.currentSrc);
        expect(selected).toMatch(new RegExp(`/${section}/${section}-${variant}-soft(?:-\\d+)?\\.webp$`));
        expect(imageRequests.filter((url) => url.includes(`/images/${section}/`))).toEqual([selected]);
        await expect(image).toHaveAttribute('loading', section === 'hero' ? 'eager' : 'lazy');
        await expect(image).toHaveCSS('filter', 'none');
      }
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

    const photos = page.getByRole('link', { name: /Enlarge photograph/ });
    await expect(page.getByRole('group', { name: 'Filter photographs' })).toHaveCount(0);
    await expect(photos).toHaveCount(6);
    const desktopSize = page.viewportSize()!;
    for (const size of [desktopSize, { width: 390, height: 844 }]) {
      await page.setViewportSize(size);
      const dimensions = await photos.evaluateAll((tiles) => tiles.map((tile) => {
        const { width, height, top } = tile.getBoundingClientRect();
        return { width, height, top };
      }));
      expect(dimensions.every(({ width, height }) => width > 0 && Math.abs(width - height) < 1)).toBe(true);
      expect(dimensions.map(({ top }) => top)).toEqual([
        dimensions[0].top, dimensions[0].top, dimensions[0].top,
        dimensions[3].top, dimensions[3].top, dimensions[3].top,
      ]);
      expect(dimensions[3].top).toBeGreaterThan(dimensions[0].top);
    }
    await page.setViewportSize(desktopSize);
    await expect.poll(() => page.locator('.masthead .wordmark img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    const first = photos.first();
    await first.scrollIntoViewIfNeeded();
    await expect.poll(() => first.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    await first.click();
    const viewer = page.getByRole('dialog', { name: 'Photograph viewer' });
    await expect(viewer).toBeVisible();
    expect(await viewer.evaluate((dialog) => getComputedStyle(dialog, '::backdrop').backdropFilter)).toBe('blur(12px)');
    await expect(viewer.getByRole('button', { name: 'Close photograph viewer' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(viewer.getByRole('img')).toHaveAccessibleName('Two people chatting across a café table');
    await page.keyboard.press('Escape');
    await expect(viewer).toBeHidden();
    await expect(first).toBeFocused();

    await page.getByLabel('Full name').fill('Demo Reader');
    await page.getByLabel('Email address').fill('reader@example.test');
    await page.getByRole('button', { name: 'Enquiry category' }).click();
    await page.getByRole('option', { name: 'General Enquiry' }).click();
    await page.getByLabel('Message').fill('Sample enquiry');
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByText('Demo check complete. No enquiry was sent.')).toBeVisible();
    const socials = page.getByRole('navigation', { name: 'Social media' });
    await expect(socials.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/in\/folasadefasoyiro/);
    await expect(socials.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', /instagram\.com\/written_from_theheart_sade/);
    expect(errors).toEqual([]);
  });
});

