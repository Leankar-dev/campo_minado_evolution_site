import type { APIRoute } from 'astro';

// Gerado para que o endereço do sitemap siga o domínio configurado.
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`,
  );
