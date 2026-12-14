import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('FAQ lista as perguntas por categoria e abre a resposta', async ({
  page,
}) => {
  await page.goto('/faq/');
  await expect(page.locator('main details')).toHaveCount(18);
  await expect(page.locator('main h2')).toHaveCount(7); // 6 categorias + CTA
  const question = page.getByText('Posso perder no primeiro toque?');
  await question.click();
  await expect(page.getByText('ficam sempre sem minas')).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});

test('o vídeo pede para não ser baixado antes do clique', async ({
  page,
  request,
  browserName,
}) => {
  const requested: string[] = [];
  page.on('request', (r) => requested.push(r.url()));
  await page.goto('/en/');
  const video = page.locator('#video video');
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveAttribute('preload', 'none');
  await expect(page.getByText('The video is in Portuguese.')).toBeVisible();
  // preload é só uma sugestão: o WebKit no Linux baixa o arquivo mesmo assim.
  if (browserName !== 'webkit') {
    expect(requested.filter((url) => url.endsWith('.mp4'))).toEqual([]);
  }

  for (const path of [
    await video.getAttribute('poster'),
    await video.locator('source').getAttribute('src'),
  ]) {
    expect((await request.get(path!)).status(), path!).toBe(200);
  }
});

test('suporte mostra o e-mail e prepara o assunto', async ({ page }) => {
  await page.goto('/it/support/');
  await expect(page.getByText('leankar.dev@gmail.com')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Invia e-mail' })).toHaveAttribute(
    'href',
    'mailto:leankar.dev@gmail.com?subject=Assistenza%3A%20Campo%20Minado%20Evolution',
  );
});

test('a política não aprovada não é publicada', async ({ page }) => {
  for (const path of ['/privacy/', '/en/privacy/']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
  }
  await page.goto('/');
  await expect(
    page.getByRole('link', { name: 'Política de privacidade' }),
  ).toHaveAttribute(
    'href',
    'https://leankar-dev.github.io/campo_minado_evolution_privacy_policy/',
  );
});

for (const [path, lang, heading, home] of [
  ['/nao-existe/', 'pt-BR', 'Página não encontrada', '/'],
  ['/en/missing/', 'en', 'Page not found', '/en/'],
  ['/es/no-existe/', 'es', 'Página no encontrada', '/es/'],
  ['/it/manca/', 'it', 'Pagina non trovata', '/it/'],
] as const) {
  test(`404 no idioma do caminho: ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(page.locator('main:visible a').first()).toHaveAttribute(
      'href',
      home,
    );
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}

test('links internos das páginas existem', async ({ page, request }) => {
  const found = new Set<string>();
  for (const prefix of ['', '/en', '/es', '/it']) {
    for (const path of ['/', '/faq/', '/support/']) {
      await page.goto(`${prefix}${path}`);
      const hrefs = await page
        .locator('a[href^="/"], a[href^="#"]')
        .evaluateAll((links) =>
          links.map((a) => (a as HTMLAnchorElement).href),
        );
      hrefs.forEach((href) => found.add(href));
    }
  }
  for (const href of found) {
    const { pathname, hash } = new URL(href);
    const response = await request.get(pathname);
    expect(response.status(), href).toBe(200);
    if (hash) {
      expect(await response.text(), href).toContain(`id="${hash.slice(1)}"`);
    }
  }
});
