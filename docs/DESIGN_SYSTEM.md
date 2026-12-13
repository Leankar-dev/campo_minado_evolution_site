# Design system e componentes

FASE 5, 2026-12-13. Base: `app_colors.dart` do app, [SITE_MAP.md](SITE_MAP.md) e [I18N.md](I18N.md).

## 1. Direção visual

O site parece o jogo: fundo azul-noite, peças em relevo como as células do tabuleiro, âmbar de bandeira nos destaques e o logo alado com o cenário em pixel art no hero. Só tema escuro.

## 2. Cores

| Token | Valor | Uso | Contraste |
|---|---|---|---|
| `bg` | `#0F172A` | Fundo da página | |
| `surface` | `#1E293B` | Cartões, célula aberta | |
| `surface-raised` | `#334155` | Célula fechada | |
| `border` | `#334155` | Divisórias decorativas | |
| `border-strong` | `#64748B` | Contorno de controles e células fechadas | 3,75:1 no fundo, 3,07:1 na superfície |
| `text` | `#F8FAFC` | Texto principal | 13,98:1 ou mais |
| `text-soft` | `#CBD5E1` | Texto de apoio | 9,85:1 ou mais |
| `text-muted` | `#94A3B8` | Legendas | 5,71:1 ou mais |
| `primary` | `#0369A1` | Botão, com texto branco | 5,93:1 |
| `primary-hover` | `#075985` | Botão sob o ponteiro | 7,56:1 |
| `link` | `#38BDF8` | Links e anel de foco | 6,83:1 ou mais |
| `flag` | `#F59E0B` | Bandeiras e destaques | 6,81:1 ou mais |
| `success` | `#22C55E` | Fácil, vitória | 6,42:1 ou mais |
| `danger` | `#F87171` | Texto de derrota | 5,29:1 ou mais |
| `mine` | `#EF4444` | Fundo da célula com mina, com ícone escuro | 4,74:1 |

Os contrastes citam o pior caso entre fundo e superfície.

Números do tabuleiro, de 1 a 8: `#60A5FA` `#4ADE80` `#F87171` `#A5B4FC` `#FDA4AF` `#22D3EE` `#C4B5FD` `#CBD5E1`. A cor nunca é a única informação: o algarismo está sempre visível.

Níveis: Fácil `success`, Médio `flag`, Difícil `danger`.

## 3. Tipografia

Montserrat nos títulos (700 e 800), Inter no texto (400 e 600).

| Token | Tamanho | Uso |
|---|---|---|
| `display` | `clamp(2rem, 1.4rem + 3vw, 3.5rem)` | H1 |
| `h2` | `clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)` | Seções |
| `h3` | `1.25rem` | Recursos e perguntas |
| `lead` | `1.125rem` | Apoio do hero |
| `body` | `1rem`, altura de linha 1,6 | Texto |
| `small` | `0.875rem` | Legendas e rodapé |

## 4. Espaço, layout e formas

- Escala de espaçamento do Tailwind (base de 4 px).
- Margem lateral: 16 px no celular, 32 px a partir de `md`.
- Espaço vertical entre seções: `clamp(3rem, 8vw, 6rem)`.
- Largura máxima: 72 rem no conteúdo, 45 rem em textos longos.
- Pontos de quebra padrão do Tailwind: `sm` 40, `md` 48, `lg` 64 e `xl` 80 rem. O layout é pensado primeiro para 320 px.
- Raios: 4 px nas células, 10 px nos botões, 16 px nos cartões.
- Relevo: borda superior clara e inferior escura, como uma célula fechada. Sombras só nas telas do celular.

## 5. Estados

| Elemento | Repouso | Sobre | Pressionado | Foco |
|---|---|---|---|---|
| Botão primário | `primary` | `primary-hover` | desce 1 px | anel `link` de 2 px, afastado 2 px |
| Botão secundário | contorno `border-strong` | fundo `surface` | desce 1 px | mesmo anel |
| Link | `link`, sublinhado no texto corrido | sublinhado | | mesmo anel |
| Célula fechada | `surface-raised` com contorno `border-strong` | clareia | afunda | mesmo anel |

Alvos de toque com no mínimo 44×44 px, inclusive as células da demonstração: a 320 px, seis colunas de 44 px com intervalo de 4 px ocupam 284 px e cabem.

## 6. Movimento

150 ms em interações, 250 ms na abertura de células e 500 ms na entrada das seções. Só `opacity` e `transform`. Com `prefers-reduced-motion`, nada se move. O conteúdo é visível mesmo sem JavaScript.

## 7. Ícones e imagens

- Ícones próprios em SVG (mina, bandeira, relógio, reiniciar, menu), em vez de emoji, para aparecerem iguais em todos os sistemas.
- Capturas sem moldura dentro de uma moldura de celular feita em CSS.
- Selo da Google Play: imagem oficial, sem alterações. Até ser baixado, um botão de texto "Disponível no Google Play".

## 8. Componentes

| Componente | Recebe | JavaScript |
|---|---|---|
| `BaseLayout` | idioma, página, metadados | não |
| `SEOHead` | título, descrição, URLs alternativas | não |
| `Header` | textos, idioma, página | pouco (menu no celular) |
| `LanguageSwitcher` | idioma e página | não |
| `Footer` | textos, idioma | não |
| `Hero` | textos, imagens | não |
| `FactStrip` | lista de fatos | não |
| `PlayableDemo` | textos | sim |
| `FeatureShowcase` | título, texto, imagem, lado | não |
| `PhoneFrame` | imagem, texto alternativo | não |
| `ScreenshotGallery` | imagens e legendas | pouco (botões; a rolagem funciona sem) |
| `VideoSection` | textos, ID do YouTube | pouco (carrega no clique) |
| `FAQAccordion` | perguntas e respostas | não |
| `DownloadCTA` | textos | não |
| `PlayStoreBadge` | idioma | não |
| `SupportContact` | textos, e-mail | não |
| `Section`, `Button`, `Icon` | conteúdo | não |

`FeatureCard` e `Breadcrumbs`, citados no prompt, não entram: os recursos usam `FeatureShowcase` e o site é plano.
