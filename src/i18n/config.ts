export const locales = ['pt', 'en', 'es', 'it'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pt';

export const localeMeta: Record<
  Locale,
  { lang: string; ogLocale: string; label: string }
> = {
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', label: 'Português' },
  en: { lang: 'en', ogLocale: 'en_US', label: 'English' },
  es: { lang: 'es', ogLocale: 'es_ES', label: 'Español' },
  it: { lang: 'it', ogLocale: 'it_IT', label: 'Italiano' },
};
