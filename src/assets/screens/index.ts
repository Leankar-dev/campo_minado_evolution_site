import type { ImageMetadata } from 'astro';
import type { Locale } from '@/i18n/config';

export type Screen =
  | 'menu'
  | 'menu-light'
  | 'game-dark'
  | 'flags'
  | 'opening'
  | 'tutorial'
  | 'drawer'
  | 'language';

const files = import.meta.glob<ImageMetadata>('./*/*.png', {
  eager: true,
  import: 'default',
});

/** Captura no idioma pedido; sem ela, a portuguesa. */
export function getScreen(locale: Locale, name: Screen): ImageMetadata {
  const image = files[`./${locale}/${name}.png`] ?? files[`./pt/${name}.png`];
  if (!image) throw new Error(`Captura ausente: ${name}`);
  return image;
}
