import { expect, test } from '@playwright/test';

// Aumentar a fonte pelo navegador muda os pontos de quebra em rem; só o
// protocolo do Chromium reproduz isso nos testes.
test.skip(({ browserName }) => browserName !== 'chromium');

for (const size of [24, 32]) {
  for (const width of [360, 1280]) {
    test(`fonte do navegador em ${size}px, tela de ${width}px: nada sai da tela`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 });
      const session = await page.context().newCDPSession(page);
      await session.send('Page.enable');
      await session.send('Page.setFontSizes', {
        fontSizes: { standard: size, fixed: size },
      });
      for (const path of ['/', '/es/', '/it/faq/', '/support/']) {
        await page.goto(path);
        await expect(page.locator('html')).toHaveCSS('font-size', `${size}px`);
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow, path).toBeLessThanOrEqual(0);
      }
    });
  }
}
