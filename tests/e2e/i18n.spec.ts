import { expect, test } from '@playwright/test';

const locales = [
  ['', 'Português'],
  ['/en', 'English'],
  ['/es', 'Español'],
  ['/it', 'Italiano'],
] as const;
const pages = ['/', '/faq/', '/support/'];

test('cada página tem título, descrição e canonical próprios, sem erros', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const [prefix] of locales) {
    for (const path of pages) {
      await page.goto(`${prefix}${path}`);
      titles.add(await page.title());
      descriptions.add(
        (await page
          .locator('meta[name="description"]')
          .getAttribute('content'))!,
      );
      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href');
      expect(new URL(canonical!).pathname).toBe(`${prefix}${path}`);
    }
  }
  expect(titles.size).toBe(12);
  expect(descriptions.size).toBe(12);
  expect(errors).toEqual([]);
});

test('trocar de idioma mantém a mesma página', async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    for (const [prefix, label] of [...locales.slice(1), locales[0]]) {
      await page
        .locator('footer')
        .getByRole('link', { name: label })
        .click();
      await expect(page).toHaveURL(
        new RegExp(`localhost:4321${prefix}${path}$`),
      );
    }
  }
});
