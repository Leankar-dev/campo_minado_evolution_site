import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Publicar sem o domínio gravaria endereços locais nas páginas.
if (process.env.GITHUB_ACTIONS && !process.env.SITE_URL) {
  throw new Error('Defina a variável SITE_URL antes de publicar.');
}

export default defineConfig({
  // O subdomínio ainda não foi definido: a publicação informa SITE_URL.
  site: process.env.SITE_URL || 'http://localhost:4321',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es', 'it'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: { pt: 'pt-BR', en: 'en', es: 'es', it: 'it' },
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
