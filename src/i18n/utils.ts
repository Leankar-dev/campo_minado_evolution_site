import { site } from '@/config/site';
import { defaultLocale, locales, type Locale } from './config';
import en from './en';
import es from './es';
import it from './it';
import pt, { type Dictionary } from './pt';

const dictionaries: Record<Locale, Dictionary> = { pt, en, es, it };

export type Page = 'home' | 'faq' | 'support' | 'privacy';

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Caminho de uma página num idioma; o português não tem prefixo. */
export function localizedPath(locale: Locale, page: Page, hash = ''): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const path = page === 'home' ? '/' : `/${page}/`;
  return `${prefix}${path}${hash ? `#${hash}` : ''}`;
}

const mainSitePaths: Record<Locale, string> = {
  pt: '/',
  en: '/en/',
  es: '/es/',
  it: '/en/',
};

export function mainSiteUrl(locale: Locale): string {
  return new URL(mainSitePaths[locale], site.developerUrl).href;
}

export function sitePrivacyUrl(locale: Locale): string {
  return new URL('privacy.html', mainSiteUrl(locale)).href;
}

export function privacyHref(locale: Locale): string {
  return site.privacyApproved
    ? localizedPath(locale, 'privacy')
    : site.currentPrivacyUrl;
}

/** Rotas de `[...lang]`: uma por idioma. */
export function getLocalePaths() {
  return locales.map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}

export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
