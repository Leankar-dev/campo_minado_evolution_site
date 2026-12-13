import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { createGame, reveal } from '../../src/demo/engine';

/** Mesmo gerador no teste e na página, para saber onde estão as minas. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Primeira semente cuja abertura no canto não vence de imediato. */
const SEED = Array.from({ length: 100 }, (_, i) => i + 1).find(
  (seed) => reveal(createGame(6, 6, 5), 0, seeded(seed)).status === 'playing',
)!;
const board = reveal(createGame(6, 6, 5), 0, seeded(SEED));
const mine = board.cells.findIndex((c) => c.mine);
const hiddenSafe = board.cells.findIndex((c) => !c.mine && !c.revealed);

async function open(page: Page, path = '/') {
  await page.addInitScript((seed) => {
    let state = seed;
    Math.random = () => {
      state = (state * 16807) % 2147483647;
      return (state - 1) / 2147483646;
    };
  }, SEED);
  await page.goto(path);
  await expect(cell(page, 0)).toBeEnabled();
}

const cell = (page: Page, index: number) =>
  page.locator(`[data-index="${index}"]`);
const status = (page: Page) => page.locator('[data-status-text]');
const minesLeft = (page: Page) => page.locator('[data-mines]');

test('mouse: abre, marca com o botão direito e conta o tempo', async ({
  page,
}) => {
  await open(page);
  await cell(page, 0).click();
  await expect(cell(page, 0)).toHaveAttribute('data-state', 'open');
  await expect(status(page)).toContainText('abert');
  await expect(page.locator('[data-time]')).not.toHaveText('00:00');

  await cell(page, mine).click({ button: 'right' });
  await expect(cell(page, mine)).toHaveAttribute('data-state', 'flagged');
  await expect(minesLeft(page)).toHaveText('4');
  await cell(page, mine).click();
  await expect(cell(page, mine)).toHaveAttribute('data-state', 'flagged');
});

test('derrota mostra as minas e a chamada para download', async ({ page }) => {
  await open(page);
  await cell(page, 0).click();
  await cell(page, mine).click();
  await expect(cell(page, mine)).toHaveAttribute('data-state', 'exploded');
  await expect(page.locator('[data-state="mine"]')).toHaveCount(4);
  await expect(status(page)).toHaveText('Você acertou uma mina.');
  const end = page.locator('[data-end]');
  await expect(end).toBeVisible();
  await expect(end.locator('a[href*="play.google.com"]')).toBeVisible();

  const { violations } = await new AxeBuilder({ page })
    .include('#demo')
    .analyze();
  expect(violations).toEqual([]);

  await end.getByRole('button', { name: 'Tentar de novo' }).click();
  await expect(page.locator('[data-state="hidden"]')).toHaveCount(36);
  await expect(end).toBeHidden();
  await expect(cell(page, mine)).toBeFocused();
});

test('vitória ao abrir todas as células seguras', async ({ page }) => {
  await open(page);
  await cell(page, 0).click();
  for (let index = 0; index < 36; index++) {
    if (board.cells[index]!.mine) continue;
    if ((await cell(page, index).getAttribute('data-state')) === 'hidden') {
      await cell(page, index).click();
    }
  }
  await expect(status(page)).toContainText('Você venceu em 00:');
  await expect(page.locator('[data-again]')).toHaveText('Jogar de novo');
});

test('teclado: setas movem, F marca e Enter abre', async ({ page }) => {
  await open(page);
  await cell(page, 0).focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  await expect(cell(page, 7)).toBeFocused();
  await page.keyboard.press('f');
  await expect(cell(page, 7)).toHaveAttribute('data-state', 'flagged');
  await page.keyboard.press('f');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Enter');
  await expect(cell(page, 0)).toHaveAttribute('data-state', 'open');
  await expect(cell(page, 0)).toBeFocused();
  await expect(page.locator('[data-index][tabindex="0"]')).toHaveCount(1);
});

test('modo bandeira e bandeira antes do primeiro toque', async ({ page }) => {
  await open(page);
  const toggle = page.getByRole('button', { name: 'Modo bandeira' });
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await cell(page, 35).click();
  await expect(cell(page, 35)).toHaveAttribute('data-state', 'flagged');
  await toggle.click();
  await cell(page, 0).click();
  await expect(cell(page, 35)).toHaveAttribute('data-state', 'flagged');
  await expect(minesLeft(page)).toHaveText('4');
});

test.describe('toque', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 740 } });

  test('toque abre e toque longo marca uma única vez', async ({
    page,
    browserName,
  }) => {
    await open(page);
    await cell(page, 0).tap();
    await expect(cell(page, 0)).toHaveAttribute('data-state', 'open');

    const target = cell(page, hiddenSafe);
    await target.scrollIntoViewIfNeeded();
    if (browserName === 'chromium') {
      // Gesto real: inclui o contextmenu que o navegador dispara sozinho.
      const box = (await target.boundingBox())!;
      const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      const session = await page.context().newCDPSession(page);
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [point],
      });
      await page.waitForTimeout(900);
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchEnd',
        touchPoints: [],
      });
    } else {
      // Os outros motores não simulam o gesto; enviam-se os eventos.
      await target.dispatchEvent('pointerdown', { pointerType: 'touch' });
      await page.waitForTimeout(900);
      await target.dispatchEvent('pointerup', { pointerType: 'touch' });
      await target.dispatchEvent('click');
    }
    await page.waitForTimeout(200);
    await expect(target).toHaveAttribute('data-state', 'flagged');
    await expect(minesLeft(page)).toHaveText('4');
  });

  test('células têm ao menos 44px a 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await open(page);
    const box = (await cell(page, 0).boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mostra uma captura no lugar do tabuleiro', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.demo-app')).toBeHidden();
    await expect(page.locator('.demo-fallback img')).toBeVisible();
    await expect(page.locator('.gallery-buttons')).toBeHidden();
  });
});

for (const [width, height] of [
  [360, 640],
  [1280, 720],
] as const) {
  for (const path of ['/', '/en/', '/es/', '/it/']) {
    test(`${path}: download visível sem rolar em ${width}×${height}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const badge = page.locator('main a[href*="play.google.com"]').first();
      await expect(badge).toBeInViewport({ ratio: 1 });
    });
  }
}

test('galeria rola pelos botões', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('[data-track]');
  await page.getByRole('button', { name: 'Próximas capturas' }).click();
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(0);
});
