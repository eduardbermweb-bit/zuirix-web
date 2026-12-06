import { test, expect } from '@playwright/test';

const origin = 'http://127.0.0.1:8780';

test('portfolio keeps Lex and links to both approved fictional demos', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#portafolio').getByRole('heading', { name: 'Lex Motion Engine' })).toBeVisible();
  const portfolio = page.locator('#portafolio');
  for (const [name, href] of [['Fonda del Patio', '/demos/#restaurante'], ['Casa Marea', '/demos/#catalogo']]) {
    const card = portfolio.locator('article').filter({ has: page.getByRole('heading', { name }) });
    await expect(card).toContainText('Demo ficticia');
    await expect(card.getByRole('link')).toHaveAttribute('href', href);
  }
});

test('direct hashes initialize each demo and assets stay same-origin', async ({ page }) => {
  const errors = [];
  const thirdParty = [];
  const failed = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', request => { if (new URL(request.url()).origin !== origin) thirdParty.push(request.url()); });
  page.on('requestfailed', request => failed.push(request.url()));
  for (const [hash, title] of [['#restaurante', 'Comida de patio.'], ['#catalogo', 'Detalles que se quedan.']]) {
    await page.goto(origin + '/demos/' + hash, { waitUntil: 'networkidle' });
    await expect(page.locator('#experience .intro h2')).toHaveText(title);
    expect(await page.evaluate(() => location.hash)).toBe(hash);
  }
  expect(thirdParty).toEqual([]);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test('restaurant filters, keyboard, quantities and simulated order work responsively', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/demos/#restaurante');
  expect(await page.evaluate(() => innerWidth)).toBe(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const drinks = page.getByRole('button', { name: 'Bebidas' });
  await drinks.focus();
  await expect(drinks).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: /Saril con jengibre/ })).toBeVisible();
  await expect(page.getByText('Sancocho', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Todo' }).click();
  await page.getByRole('button', { name: /Agregar Saril con jengibre/ }).click();
  await expect(page.locator('#basketCount')).toContainText('1');
  await page.locator('[data-plus="saril"]').click();
  await expect(page.locator('#basketCount')).toContainText('2');
  await page.locator('[data-minus="saril"]').click();
  await expect(page.locator('#basketCount')).toContainText('1');
  await page.getByRole('button', { name: /Simular mensaje/ }).click();
  await expect(page.locator('#msg')).toBeVisible();
  await expect(page.locator('#messageText')).toHaveValue(/Hola, Fonda del Patio/);
  await expect(page.locator('#messageText')).toHaveValue(/Me gustaría consultar este pedido para retirar/);
  await expect(page.getByText(/no abre WhatsApp ni envía nada/i)).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  expect(await page.evaluate(() => innerWidth)).toBe(1440);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
});

test('catalog filters and quantity controls show only a simulated inquiry', async ({ page }) => {
  await page.goto('/demos/#catalogo');
  await page.getByRole('button', { name: 'Regalos' }).click();
  await expect(page.getByText('Kit Mañanas', { exact: true })).toBeVisible();
  await expect(page.getByText('Taza Terracota', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: /Agregar Kit Mañanas/ }).click();
  await expect(page.locator('#basketCount')).toContainText('1');
  await page.locator('[data-plus="kit"]').click();
  await expect(page.locator('#basketCount')).toContainText('2');
  await page.getByRole('button', { name: /Simular mensaje/ }).click();
  await expect(page.locator('#msg')).toBeVisible();
  await expect(page.locator('#messageText')).toHaveValue(/Hola, Casa Marea/);
  await expect(page.locator('#messageText')).toHaveValue(/¿Me confirman si tienen disponibilidad/);
  await expect(page.getByText(/no abre WhatsApp ni envía nada/i)).toBeVisible();
  await expect(page.locator('form')).toHaveCount(0);
});

test('demo header links return to home while tabs stay independent at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 });
  const routes = [
    ['/demos/#restaurante', 'Comida de patio.', 'catalogo', 'Detalles que se quedan.'],
    ['/demos/#catalogo', 'Detalles que se quedan.', 'restaurante', 'Comida de patio.'],
  ];

  for (const [route, title, otherTab, otherTitle] of routes) {
    await page.goto(route);
    const logo = page.getByRole('link', { name: 'Zuirix, inicio' });
    const back = page.getByRole('link', { name: 'Volver al inicio' });
    await expect(page.locator('#experience .intro h2')).toHaveText(title);
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute('href', '/');
    await expect(back).toBeVisible();
    await expect(back).toHaveAttribute('href', '/');
    await expect(page.locator('#restaurante')).toHaveAttribute('href', '#restaurante');
    await expect(page.locator('#catalogo')).toHaveAttribute('href', '#catalogo');
    expect(await page.evaluate(() => innerWidth)).toBe(320);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.locator('#' + otherTab).click();
    await expect(page).toHaveURL(new RegExp('#' + otherTab + '$'));
    await expect(page.locator('#experience .intro h2')).toHaveText(otherTitle);

    await page.goto(route);
    await logo.focus();
    await expect(logo).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(origin + '/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.goto(route);
    await back.focus();
    await expect(back).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(origin + '/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }

  const noJs = await page.context().browser().newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 812 },
  });
  const staticPage = await noJs.newPage();
  await staticPage.goto(origin + '/demos/#catalogo');
  await expect(staticPage.getByRole('link', { name: 'Zuirix, inicio' })).toBeVisible();
  await expect(staticPage.getByRole('link', { name: 'Volver al inicio' })).toBeVisible();
  await staticPage.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(staticPage).toHaveURL(origin + '/');
  await expect(staticPage.getByRole('heading', { level: 1 })).toBeVisible();
  await noJs.close();
});
