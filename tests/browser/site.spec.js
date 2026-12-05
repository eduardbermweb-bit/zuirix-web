import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const widths = [320, 375, 390, 768, 1024, 1440];
const evidenceRoot = process.env.ZUIRIX_QA_DIR
  || path.join(homedir(), 'Downloads', 'Zuirix-Web-v2-QA');

async function observePage(page) {
  const issues = [];
  page.on('pageerror', (error) => issues.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') issues.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => {
    const url = new URL(request.url());
    // Tally's optional Sentry telemetry can be blocked without affecting form delivery.
    if (/\.ingest\..*\.sentry\.io$/.test(url.hostname)) return;
    issues.push(`requestfailed: ${url.origin}${url.pathname}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && !response.url().includes('/ruta-inexistente')) {
      issues.push(`http ${response.status()}: ${response.url()}`);
    }
  });
  return issues;
}

test('responsive, themes and official contact destinations', async ({ page }, testInfo) => {
  const issues = await observePage(page);
  await page.setViewportSize({ width: 320, height: 960 });
  await page.goto('/', { waitUntil: 'networkidle' });
  for (const width of widths) {
    await page.setViewportSize({ width, height: 960 });
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme });
      expect(await page.evaluate(() => innerWidth)).toBe(width);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByText('$150', { exact: false })).toBeAttached();
      await expect(page.getByRole('link', { name: /Contactar por correo/ }))
        .toHaveAttribute('href', 'mailto:hola@zuirix.com');
      await expect(page.locator('#business-whatsapp'))
        .toHaveAttribute('href', 'https://wa.me/50769715647');
      await expect(page.locator('#tally-direct-link'))
        .toHaveAttribute('href', 'https://tally.so/r/ladp2p');
      if (width === 390 && colorScheme === 'light') {
        await page.locator('#tally-frame').scrollIntoViewIfNeeded();
        const frame = page.frameLocator('#tally-frame iframe');
        await expect(frame.getByText('Zuirix — Solicitud de propuesta gratuita')).toBeVisible({ timeout: 30000 });
        await expect(frame.getByRole('button', { name: 'Solicitar propuesta' })).toBeVisible();
        await expect.poll(() => frame.locator('body').evaluate((body) => {
          const button = [...document.querySelectorAll('button')]
            .find((element) => element.innerText.trim() === 'Solicitar propuesta');
          return button && button.getBoundingClientRect().bottom <= innerHeight + 2;
        })).toBe(true);
      }

      const overflow = await page.evaluate(() => ({
        viewport: innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      expect(overflow.document, JSON.stringify(overflow)).toBeLessThanOrEqual(width);
      expect(overflow.body, JSON.stringify(overflow)).toBeLessThanOrEqual(width);

      if ([320, 390, 1440].includes(width)) {
        const dir = path.join(evidenceRoot, testInfo.project.name, colorScheme);
        await mkdir(dir, { recursive: true });
        await page.screenshot({
          path: path.join(dir, `${width}px.png`),
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  }
  expect(issues, issues.join('\n')).toEqual([]);
});

test('mobile menu, keyboard focus, privacy and no-JavaScript content', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const issues = await observePage(page);
  await page.goto('/');
  const skipLink = page.getByRole('link', { name: 'Saltar al contenido' });
  if (testInfo.project.name !== 'webkit') {
    await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    const outline = await skipLink.evaluate((element) => getComputedStyle(element).outlineStyle);
    expect(outline).not.toBe('none');
  }
  await skipLink.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await page.goto('/');
  const menu = page.locator('.mobile-nav summary');
  await menu.focus();
  await expect(menu).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.mobile-nav')).toHaveAttribute('open', '');
  await expect(page.getByRole('navigation', { name: 'Navegación móvil' })).toBeVisible();
  await expect(page.locator('#business-email')).toHaveAttribute('href', 'mailto:hola@zuirix.com');
  await expect(page.locator('#business-whatsapp')).toHaveAttribute('href', 'https://wa.me/50769715647');
  expect(issues, issues.join('\n')).toEqual([]);
  await page.goto('/privacy.html');
  await expect(page.getByRole('main')).toBeVisible();
  const missing = await page.goto('/ruta-inexistente');
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole('heading')).toBeVisible();

  const noJs = await page.context().browser().newPage({ javaScriptEnabled: false });
  await noJs.setViewportSize({ width: 320, height: 800 });
  const response = await noJs.goto('http://127.0.0.1:8780/');
  expect(response?.status()).toBe(200);
  await expect(noJs.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(noJs.getByText('$150', { exact: false })).toBeAttached();
  await expect(noJs.locator('#business-email')).toHaveAttribute('href', 'mailto:hola@zuirix.com');
  await expect(noJs.locator('#business-whatsapp')).toHaveAttribute('href', 'https://wa.me/50769715647');
  await expect(noJs.locator('#tally-direct-link')).toBeVisible();
  await expect(noJs.locator('#tally-direct-link')).toHaveAttribute('href', 'https://tally.so/r/ladp2p');
  await expect(noJs.locator('#tally-frame')).toBeHidden();
  await noJs.close();
});

test('all nine approved Lex expressions and reduced motion', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const issues = await observePage(page);
  await page.goto('/');
  const labels = {
    idle: 'Lex está quieto.', wake: 'Lex despierta.', surprised: 'Lex está asombrado.',
    happy: 'Lex está alegre.', polite: 'Lex saluda con cortesía.', thinking: 'Lex está pensando.',
    talking: 'Lex está hablando.', flying: 'Lex vuela hacia la derecha.',
    transform: 'Lex se transforma en el acento.',
  };
  for (const [state, text] of Object.entries(labels)) {
    const button = page.locator(`[data-lex-state="${state}"]`);
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.lex-stage')).toHaveAttribute('data-state', state);
    await expect(page.locator('#lex-state-label')).toHaveText(text);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.lex-stage')).not.toHaveClass(/is-animating/);
  }
  const dir = path.join(evidenceRoot, testInfo.project.name, 'lex');
  await mkdir(dir, { recursive: true });
  await page.screenshot({ path: path.join(dir, 'transform-reduced-motion.png'), fullPage: false });
  expect(issues, issues.join('\n')).toEqual([]);
});

test('automated WCAG 2.2 AA scan on light and dark themes @a11y', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = results.violations.filter(({ impact }) => ['critical', 'serious'].includes(impact));
    expect(serious, `${colorScheme}: ${JSON.stringify(serious.map(({ id, help, nodes }) => ({ id, help, count: nodes.length })))}`).toEqual([]);
  }
});
