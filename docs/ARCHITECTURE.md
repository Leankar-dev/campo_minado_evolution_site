# Arquitetura e decisões técnicas

FASE 1, 2026-12-12. Base: [FASE_0_DIAGNOSTICO.md](FASE_0_DIAGNOSTICO.md).

## 1. Decisão

**Astro 7 com saída estática, TypeScript e Tailwind CSS 4, sem framework de interface, backend ou banco de dados.**

O site é quase todo conteúdo. O Astro gera HTML pronto, envia JavaScript só onde for pedido, otimiza imagens no build, tem i18n próprio e publica no GitHub Pages. A única parte interativa relevante, a demonstração jogável, é pequena o bastante para TypeScript puro. Não há ganho concreto que justifique comparar com um framework de aplicação.

**Limitações do GitHub Pages:** sem redirecionamento no servidor, sem cabeçalhos HTTP personalizados e com uma única página 404 para o site todo.

## 2. Ambiente e dependências

- Node 24 no desenvolvimento e no CI (o Astro exige 22.23.4 ou superior). Fixar em `.nvmrc` e em `engines`.
- npm, com `package-lock.json` versionado.

| Pacote | Versão no registro npm | Uso |
|---|---|---|
| `astro` | 7.5.1 | Framework |
| `typescript` | **6.0.3** | `@astrojs/check` 0.9.12 aceita só 5 e 6; o 7.0.2 fica de fora |
| `@astrojs/check` | 0.9.12 | Verificação de tipos |
| `tailwindcss`, `@tailwindcss/vite` | 4.3.5 | Estilos, via plugin do Vite |
| `@astrojs/sitemap` | 3.7.8 | Sitemap com `hreflang` |
| `@fontsource-variable/inter`, `-montserrat` | 5.3.x | Fontes auto-hospedadas |
| `vitest` | 5.1.2 | Testes da lógica |
| `@playwright/test`, `@axe-core/playwright` | 1.66.0 / 4.14.1 | Testes no navegador e acessibilidade |

As versões serão confirmadas na instalação (etapa 6.1). Lighthouse roda sob demanda na etapa 6.7, sem virar dependência. ESLint e Prettier não entram no início.

## 3. Rotas e idiomas

| Idioma | Início | Demais páginas | `lang` |
|---|---|---|---|
| Português (padrão) | `/` | `/faq/`, `/support/`, `/privacy/` | `pt-BR` |
| Inglês | `/en/` | `/en/faq/` … | `en` |
| Espanhol | `/es/` | `/es/faq/` … | `es` |
| Italiano | `/it/` | `/it/faq/` … | `it` |

- **Português sem prefixo**, em vez de `/pt/`: a raiz já é uma página real e indexável, sem redirecionamento, que o GitHub Pages não faz no servidor (`prefixDefaultLocale: false`).
- Mesmos nomes de página em todos os idiomas, para o seletor levar à página equivalente.
- Sem redirecionamento automático pelo idioma do navegador. `x-default` aponta para a raiz.
- Um arquivo por página em `src/pages/[...lang]/`, gerando os quatro idiomas, sem duplicar componentes.
- Textos em `src/i18n/{pt,en,es,it}.ts`, com o português como tipo de referência: chave faltando quebra a verificação.
- Não há página sem tradução. A publicação exige os quatro idiomas completos.
- **404:** um único `404.html`, em português, que troca para o idioma do caminho (`/en/…`) por um script curto. Sem JavaScript, fica em português.
- Francês: fora do escopo atual; a estrutura permite acrescentar.

## 4. Estilo e design tokens

Tailwind 4 com tokens em `@theme`, derivados de `app_colors.dart`. O site terá só o tema escuro, a identidade do jogo, com alternância claro/escuro apenas mostrada nas capturas.

Ajustes de contraste em relação ao app:

| Uso | Cor do app | Cor no site | Contraste |
|---|---|---|---|
| Botão com texto branco | `#0284C7` (4,1:1) | `#0369A1` | 5,93:1 |
| Números 1 a 8 sobre `#1E293B` | de 1,76:1 a 6,42:1 | `#60A5FA` `#4ADE80` `#F87171` `#A5B4FC` `#FDA4AF` `#22D3EE` `#C4B5FD` `#CBD5E1` | todos acima de 5:1 |

Fontes: Montserrat nos títulos e Inter no texto, em WOFF2, subconjunto latino, com `font-display: swap`.

## 5. Componentes

- `layouts/BaseLayout` com `SEOHead`, `Header`, `LanguageSwitcher` e `Footer`.
- `components/sections/`: `Hero`, `FeatureShowcase`, `ScreenshotGallery`, `VideoSection`, `DownloadCTA`.
- `components/ui/`: botões, selo da Google Play, cartões.
- `FAQAccordion` com `<details>`, sem JavaScript.
- `SupportContact` com link `mailto:` e o e-mail visível. Sem formulário.
- Componentes recebem textos por propriedade; nenhum texto fixo dentro deles.

## 6. Demonstração jogável

- `src/demo/engine.ts`: funções puras (gerar, revelar, marcar, verificar vitória), reproduzindo as regras dos casos de uso do app, com testes no Vitest.
- `src/demo/board.ts`: interface em TypeScript puro, sem framework.
- `PlayableDemo.astro`: marcação inicial e captura real como alternativa sem JavaScript.
- 6×6 com 5 minas. Sem armazenamento, rede ou som.
- Grade acessível: uma célula focável por vez, setas para navegar, Enter/Espaço para revelar, F para marcar, mensagens em região `aria-live`.
- O script carrega só na página inicial.

## 7. Imagens, vídeo e animações

- Originais do app continuam intactos; as cópias ficam em `src/assets/`, com a origem documentada.
- `<Picture>` do Astro com AVIF e WebP, dimensões declaradas e carregamento adiado fora do hero.
- Telas sem texto embutido. Será preciso extraí-las das gravações (exige FFmpeg, que não está no PATH) ou capturá-las no aparelho.
- Vídeo pelo YouTube, carregado só após o clique. Sem link, a seção não é publicada.
- Open Graph 1200×630, uma por idioma, geradas por `npm run og` e versionadas em `public/og/`. Refazer quando mudarem o título, os fatos ou a captura.
- As duas fontes latinas são pré-carregadas; sem isso, o FAQ tinha CLS de 0,18.
- Animações em CSS, com `IntersectionObserver` se necessário, desativadas em `prefers-reduced-motion`.

## 8. Testes e validação

| Camada | Ferramenta |
|---|---|
| Tipos e chaves de tradução | `astro check` |
| Lógica da demonstração | Vitest |
| Navegação, idiomas, demonstração, 404 e links internos | Playwright: tudo em Chromium, Firefox e WebKit; jornada também em Pixel 7, iPhone 13 e iPad Mini |
| Acessibilidade | axe no Playwright e revisão manual por teclado |
| Desempenho e SEO | Lighthouse, meta de 95 ou mais |

Medição local em 2026-12-13 (Lighthouse 13, `npm run preview`): 100 em desempenho, acessibilidade, boas práticas e SEO na inicial (PT e EN, móvel) e no FAQ (móvel). Suporte e inicial no computador já estavam em 100 antes do pré-carregamento. Falta medir no endereço publicado.

Revisão da etapa 6.7 (2026-12-13):

- 295 testes de navegador aprovados e 8 pulados (fonte ampliada, só no Chromium); 15 de unidade.
- Ordem do Tab, foco visível e tamanho dos alvos conferidos na inicial, no FAQ e no suporte; movimento reduzido não esconde conteúdo.
- Com a fonte do navegador em 150% e 200%, o conteúdo saía da tela em 360px; corrigido e coberto por `zoom.spec.ts`.
- Links externos responderam 200.
- Textos conferidos com o app 0.1.11+11 (commit `da9108c`).
- Não testado: aparelhos reais, Safari em macOS ou iOS e leitores de tela (NVDA, TalkBack, VoiceOver).

## 9. Publicação

- GitHub Actions: `actions/checkout@v7`, `withastro/action@v6` e `actions/deploy-pages@v5`, com `contents: read`, `pages: write` e `id-token: write`, conforme o guia atual do Astro.
- Domínio personalizado: `site` com o subdomínio e sem `base`. O subdomínio fica em um único ponto de configuração.
- `public/CNAME` quando o subdomínio for informado. Na FASE 7, conferir na documentação do GitHub se o arquivo é usado em publicação por Actions, pois o domínio também é definido nas configurações do repositório.
- Sem secrets no repositório.

## 10. Premissas provisórias

Adotadas porque as perguntas do diagnóstico ainda estão abertas. Podem ser trocadas sem refazer a arquitetura.

| Tema | Premissa |
|---|---|
| Idiomas | PT, EN, ES e IT |
| Analytics | Nenhum, portanto sem aviso de cookies |
| Suporte | E-mail do desenvolvedor já publicado no app (confirmado em 2026-12-13) |
| Windows | Sem botão de download até existir link público |
| Logo e ícone | Logo alado no site; arte do ícone instalado no favicon |
| Vídeo | Aguarda o link do YouTube |
| Política de privacidade | `/privacy/` só é publicada após a revisão; até lá, o site aponta para a URL atual |

## 11. Pendências que bloqueiam a publicação

- Aprovação da nova política de privacidade ([PRIVACY_REVIEW.md](PRIVACY_REVIEW.md)). Redes ativas confirmadas: Unity Ads e ironSource Ads.
- Subdomínio definitivo.
- Capturas em inglês, espanhol e italiano.

## 12. Estrutura de diretórios (FASE 4)

O site fica na raiz da pasta `campo_minado_evolution` (web), sem subpasta. Cores, tipografia e componentes estão em [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

```text
.
├── .github/workflows/deploy.yml   build, testes e publicação
├── public/                        copiado sem processamento
│   ├── favicon.ico
│   ├── icons/                     ícones 180, 192, 512 e maskable
│   ├── site.webmanifest
│   └── CNAME                      só quando houver o subdomínio
├── src/
│   ├── assets/                    imagens otimizadas no build
│   │   ├── brand/                 logo e cenário
│   │   ├── screens/{pt,en,es,it}/ capturas; sem a do idioma, usa a de pt
│   │   ├── og/                    imagens de compartilhamento
│   │   └── ORIGIN.md              de onde veio cada cópia
│   ├── components/
│   │   ├── layout/                Header, Footer, LanguageSwitcher, SEOHead
│   │   ├── sections/              Hero, FeatureShowcase, galeria, vídeo, CTA
│   │   ├── demo/                  PlayableDemo
│   │   └── ui/                    Button, Section, Icon, PhoneFrame, selo
│   ├── config/site.ts             nome, URLs, e-mail, ID do vídeo, chaves de publicação
│   ├── content/privacy/           política em pt, en, es e it
│   ├── demo/                      engine.ts (regras) e board.ts (interface)
│   ├── i18n/                      ver I18N.md
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── [...lang]/             index, faq, support e privacy
│   │   ├── 404.astro
│   │   └── robots.txt.ts          gerado com a URL do site
│   └── styles/global.css          tokens em @theme e estilos base
├── tests/
│   ├── unit/                      regras da demonstração
│   └── e2e/                       navegação, idiomas, acessibilidade
├── docs/
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── .nvmrc
├── .gitignore
└── README.md
```

Duas chaves em `config/site.ts` impedem publicar algo incompleto:

- `privacyApproved = false`: a página `/privacy/` não é gerada e os links apontam para a política atual.
- `youtubeId` vazio: a seção de vídeo não aparece.
