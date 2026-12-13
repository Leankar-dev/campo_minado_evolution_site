import { expect, test } from '@playwright/test';

for (const prefix of ['', '/en', '/es', '/it']) {
  const locale = prefix.slice(1) || 'pt';

  test(`compartilhamento e dados estruturados (${locale})`, async ({
    page,
    request,
  }) => {
    await page.goto(`${prefix}/`);
    const content = (name: string) =>
      page
        .locator(`meta[property="${name}"], meta[name="${name}"]`)
        .getAttribute('content');

    expect(await content('twitter:card')).toBe('summary_large_image');
    const image = new URL((await content('og:image'))!);
    expect(image.pathname).toBe(`/og/${locale}.jpg`);
    expect((await request.get(image.pathname)).status()).toBe(200);

    const data = () =>
      page.locator('script[type="application/ld+json"]').textContent();
    const app = JSON.parse((await data())!);
    expect(app['@type']).toBe('MobileApplication');
    expect(app.aggregateRating).toBeUndefined();

    await page.goto(`${prefix}/faq/`);
    const faq = JSON.parse((await data())!);
    expect(faq.mainEntity).toHaveLength(18);
  });
}

test('sitemap e robots não expõem a política em rascunho', async ({
  request,
}) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('sitemap-index.xml');

  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(12);
  expect(sitemap).not.toMatch(/privacy|404/);
});
