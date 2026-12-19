import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const locales = [
  { prefix: '', lang: 'pt-BR' },
  { prefix: '/en', lang: 'en' },
  { prefix: '/es', lang: 'es' },
  { prefix: '/it', lang: 'it' },
];
const pages = ['/', '/faq/', '/support/'];
const widths = [320, 768, 1024, 1440];

for (const { prefix, lang } of locales) {
  for (const path of pages) {
    const url = `${prefix}${path}`;

    test(`idioma e metadados em ${url}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });

      await page.goto(url);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"]')).toHaveCount(5);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new RegExp(`${url}$`),
      );
      expect(errors).toEqual([]);
    });

    for (const width of widths) {
      test(`${url} a ${width}px: sem rolagem lateral e sem violações`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(url);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }
  }
}

test('seletor mantém a página ao trocar de idioma', async ({ page }) => {
  await page.goto('/faq/');
  const header = page.locator('header');
  await header.locator('summary', { hasText: 'Português' }).click();
  await header.locator('a[hreflang="it"]:visible').click();
  await expect(page).toHaveURL(/\/it\/faq\/$/);
});

test('menu do celular abre, navega e fecha pelo teclado', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  const toggle = page.locator('summary', { hasText: 'Abrir menu' });
  const faq = page.locator('header nav a', { hasText: 'FAQ' }).last();

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(faq).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(faq).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('a logo da Leankar.dev leva ao site principal no idioma', async ({
  page,
}) => {
  for (const [path, target] of [
    ['/', 'https://leankar.dev/'],
    ['/en/faq/', 'https://leankar.dev/en/'],
    ['/es/', 'https://leankar.dev/es/'],
    ['/it/', 'https://leankar.dev/en/'],
  ]) {
    await page.goto(path);
    await expect(
      page.locator('header').getByRole('link', { name: 'Leankar.dev', exact: true }),
    ).toHaveAttribute('href', target);
  }
});

test('download aponta para a ficha oficial', async ({ page }) => {
  await page.goto('/en/');
  for (const link of await page.locator('a[href*="play.google.com"]').all()) {
    await expect(link).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=leankar.dev.campo_minado_evolution',
    );
  }
});

test('o rodapé leva à privacidade do site no idioma', async ({ page }) => {
  for (const [path, target] of [
    ['/', 'https://leankar.dev/privacy.html'],
    ['/en/', 'https://leankar.dev/en/privacy.html'],
    ['/es/', 'https://leankar.dev/es/privacy.html'],
    ['/it/', 'https://leankar.dev/en/privacy.html'],
  ]) {
    await page.goto(path);
    await expect(page.locator('footer a[href$="privacy.html"]')).toHaveAttribute('href', target);
  }
});
