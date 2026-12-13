import { expect, test, type Page } from '@playwright/test';

/** Toque nos aparelhos com tela de toque, clique no computador. */
async function press(page: Page, hasTouch: boolean, selector: string) {
  const target = page.locator(selector).filter({ visible: true }).first();
  if (hasTouch) await target.tap();
  else await target.click();
}

test('jornada: jogar, tirar dúvida, trocar de idioma e baixar', async ({
  page,
  hasTouch,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  const fits = async () =>
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);

  await page.goto('/');
  await fits();
  await press(page, hasTouch, '[data-index="14"]');
  await expect(page.locator('[data-index="14"]')).toHaveAttribute(
    'data-state',
    'open',
  );

  // As seções animadas por rolagem precisam aparecer em todos os motores.
  const last = page.locator('main section').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last.getByRole('heading')).toBeVisible();

  await press(page, hasTouch, 'footer a[href="/faq/"]');
  await expect(page).toHaveURL(/\/faq\/$/);
  await fits();
  await press(page, hasTouch, 'main summary');
  await expect(page.locator('main details[open] p').first()).toBeVisible();

  await press(page, hasTouch, 'footer a[hreflang="es"]');
  await expect(page).toHaveURL(/\/es\/faq\/$/);
  await fits();

  await press(page, hasTouch, 'footer a[href="/es/support/"]');
  await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
  await fits();

  await expect(
    page.locator('header a[href*="play.google.com"]'),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
