// Gera as imagens de compartilhamento (1200×630), uma por idioma.
// Uso: npm run og. As imagens em public/og/ são versionadas.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import en from '../src/i18n/en.ts';
import es from '../src/i18n/es.ts';
import it from '../src/i18n/it.ts';
import pt from '../src/i18n/pt.ts';

const path = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url));
const data = (file, type) =>
  `data:${type};base64,${readFileSync(path(file)).toString('base64')}`;
const font = (name) =>
  data(
    `node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`,
    'font/woff2',
  );

const scenery = data('src/assets/brand/scenery.png', 'image/png');
const logo = data('src/assets/brand/logo.png', 'image/png');
const screen = data('src/assets/screens/pt/game-dark.png', 'image/png');

const html = (t) => `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: M; src: url(${font('montserrat')}); font-weight: 100 900 }
  @font-face { font-family: I; src: url(${font('inter')}); font-weight: 100 900 }
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative;
    color: #f8fafc; font-family: I;
    background: linear-gradient(90deg, rgb(15 23 42 / .96) 45%, rgb(15 23 42 / .55)),
      url(${scenery}) bottom / cover }
  .text { position: absolute; left: 72px; top: 56px; width: 680px }
  img.logo { width: 300px }
  h1 { font: 800 52px/1.12 M; margin: 24px 0 20px; text-wrap: balance }
  p { font-size: 26px; font-weight: 600; margin: 0; color: #f59e0b }
  .phone { position: absolute; right: 90px; top: 60px; width: 320px; padding: 9px;
    background: #000; border: 1px solid #64748b; border-radius: 44px; transform: rotate(4deg) }
  .phone img { display: block; width: 100%; border-radius: 36px }
</style>
<div class="text">
  <img class="logo" src="${logo}">
  <h1>${t.hero.title}</h1>
  <p>${t.facts.free} · ${t.facts.offline}</p>
</div>
<div class="phone"><img src="${screen}"></div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [locale, dictionary] of Object.entries({ pt, en, es, it })) {
  await page.setContent(html(dictionary), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path(`public/og/${locale}.jpg`), type: 'jpeg', quality: 85 });
  console.log(`public/og/${locale}.jpg`);
}
await browser.close();
