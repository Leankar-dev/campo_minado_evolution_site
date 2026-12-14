# Campo Minado Evolution — Website

Site oficial do aplicativo **Campo Minado Evolution**, desenvolvido por [Leankar.dev](https://leankar.dev).

**Site:** <https://campominadoevolution.leankar.dev>

[Baixar o app na Google Play](https://play.google.com/store/apps/details?id=leankar.dev.campo_minado_evolution)

O site é estático e tem:

- Página inicial com apresentação do jogo, capturas de tela e uma demonstração jogável (6×6, 5 minas) por mouse, toque e teclado.
- FAQ, suporte e página 404. A nova política de privacidade ainda não está publicada; o site aponta para a atual.
- Quatro idiomas: português (padrão), inglês, espanhol e italiano.

## Tecnologias

- [Astro 7](https://astro.build/) com saída estática
- TypeScript, sem framework de interface, backend ou banco de dados
- Tailwind CSS 4
- Vitest (lógica) e Playwright com axe (navegador e acessibilidade)

## Requisitos

- Node.js 22.23.4 ou superior (o projeto usa o 24, fixado em `.nvmrc`)
- npm

## Instalação e execução local

```sh
git clone https://github.com/Leankar-dev/campo_minado_evolution_site.git
cd campo_minado_evolution_site
npm ci
npm run dev
```

O endereço local é <http://localhost:4321>.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run check` | Verifica tipos e chaves de tradução |
| `npm run build` | Executa a verificação e gera o site em `dist/` |
| `npm run preview` | Serve o conteúdo de `dist/` |
| `npm test` | Testes de unidade (Vitest) |
| `npm run test:e2e` | Testes no navegador (Playwright) |
| `npm run og` | Regera as imagens de compartilhamento em `public/og/` |

Os testes no navegador usam o build de produção. Antes da primeira execução, instale os navegadores:

```sh
npx playwright install
npm run build
npm run test:e2e
```

A porta 4321 precisa estar livre, pois o Playwright inicia o próprio servidor. O `npm run og` usa o Chromium instalado pelo Playwright.

## Configuração

### Endereço do site

A variável de ambiente `SITE_URL` define o endereço usado em canonical, `hreflang`, sitemap e metadados. Sem ela, o build usa `http://localhost:4321`. No GitHub Actions, o build falha se ela não for informada.

PowerShell:

```powershell
$env:SITE_URL = 'https://campominadoevolution.leankar.dev'; npm run build
```

Bash:

```sh
SITE_URL=https://campominadoevolution.leankar.dev npm run build
```

### Publicação

O workflow [deploy.yml](.github/workflows/deploy.yml) roda os testes em cada push e pull request para `main`. Na `main`, ele também publica no GitHub Pages. Se algum teste falhar, a versão no ar continua.

Na publicação, o endereço vem da variável `SITE_URL` do repositório (*Settings > Secrets and variables > Actions > Variables*). Sem ela, nada é publicado. O domínio personalizado fica em *Settings > Pages*, e o DNS é um registro `CNAME` de `campominadoevolution` para `leankar-dev.github.io`.

Para publicar sem um novo commit, use *Actions > Testes e publicação > Run workflow*.

### Dados do produto

Ficam em `src/config/site.ts`: links, e-mail de suporte e duas chaves que impedem publicar conteúdo incompleto:

- `privacyApproved`: enquanto for `false`, a página `/privacy/` não é gerada no build (só aparece no `npm run dev`, para revisão) e os links apontam para a política já publicada.
- `video`: arquivo e imagem de capa em `public/video/`, com a data e a duração usadas nos dados estruturados. A página pede ao navegador que só baixe o vídeo depois do clique.

## Estrutura

```text
.
├── public/               arquivos copiados sem processamento
├── scripts/              geração das imagens de compartilhamento
├── src/
│   ├── assets/           logo, cenário e capturas
│   ├── components/       layout, seções, demonstração e interface
│   ├── config/site.ts    dados do produto
│   ├── content/privacy/  política de privacidade por idioma
│   ├── demo/             regras (engine.ts) e interface (board.ts) da demonstração
│   ├── i18n/             textos dos quatro idiomas
│   ├── layouts/          layout base
│   ├── pages/            rotas
│   └── styles/           estilos e tokens de design
└── tests/
    ├── unit/             regras da demonstração
    └── e2e/              navegação, idiomas, SEO, layout e demonstração
```

## Idiomas

O português fica na raiz (`/`); os demais usam prefixo (`/en/`, `/es/`, `/it/`). Os textos ficam em `src/i18n/`, com o português como referência: uma chave faltando em outro idioma quebra a verificação.

A origem das imagens copiadas do app está em [src/assets/ORIGIN.md](src/assets/ORIGIN.md).

## Pendências

- Aprovar a nova política de privacidade.
- Fazer capturas de tela em inglês, espanhol e italiano (hoje usam as de português).
