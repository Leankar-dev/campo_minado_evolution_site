# Mapa do site, fluxos e wireframes

FASE 2, 2026-12-13. Base: [FASE_0_DIAGNOSTICO.md](FASE_0_DIAGNOSTICO.md) e [ARCHITECTURE.md](ARCHITECTURE.md). Os textos citados aqui são indicativos; a redação final sai na FASE 3.

## 1. Mapa do site

| Página | PT (padrão) | EN, ES, IT | Objetivo |
|---|---|---|---|
| Início | `/` | `/{idioma}/` | Apresentar o jogo, deixar experimentar e levar ao download |
| FAQ | `/faq/` | `/{idioma}/faq/` | Tirar dúvidas |
| Suporte | `/support/` | `/{idioma}/support/` | Levar ao contato com as informações certas |
| Privacidade | `/privacy/` | `/{idioma}/privacy/` | Política de privacidade (só após revisão) |
| 404 | `/404.html` | o mesmo arquivo | Recuperar quem errou o endereço |

A estrutura é plana, sem subpáginas e sem breadcrumbs.

## 2. Navegação

### 2.1 Cabeçalho

| Item | Destino |
|---|---|
| Logo | Início do idioma atual |
| Jogar | `/#demo` |
| Recursos | `/#features` |
| FAQ | `/faq/` |
| Suporte | `/support/` |
| Seletor de idioma | Mesma página no outro idioma |
| Botão Google Play | Ficha oficial |

No celular ficam visíveis o logo, o botão da Google Play e o botão de menu. Os demais itens e o idioma ficam no menu, que abre e fecha por teclado.

As âncoras são iguais em todos os idiomas: `#demo`, `#features`, `#screenshots`, `#video`, `#download`.

### 2.2 Rodapé

- Nome do app e uma frase curta.
- Links: Início, Recursos, FAQ, Suporte, Política de privacidade, Google Play.
- Idiomas.
- "© 2026 Leankar.dev", com link para `leankar.dev`.

Até a política ser aprovada, "Política de privacidade" aponta para a URL atual, `https://leankar-dev.github.io/campo_minado_evolution_privacy_policy/`.

## 3. Fluxos

| Quem chega | Caminho | Resultado |
|---|---|---|
| Visitante do `leankar.dev` | Página atual do app → `/` → demonstração → Google Play | Instalação |
| Visitante de busca ou link | `/` → Google Play direto no hero | Instalação |
| Quem quer testar antes | `/` → "Experimente aqui" → `#demo` → fim da partida → Google Play | Instalação |
| Jogador com dúvida | `/faq/` → `/support/` se não resolver → e-mail | Contato |
| Quem procura a privacidade | Rodapé → `/privacy/` | Leitura |
| Endereço errado | 404 → início no idioma do caminho | Recuperação |

Trocar o idioma mantém a página. Não há redirecionamento automático.

## 4. Wireframes

### 4.1 Início, desktop

```text
┌──────────────────────────────────────────────────────────────┐
│ [logo]   Jogar  Recursos  FAQ  Suporte     PT▾  [Google Play]│
├──────────────────────────────────────────────────────────────┤
│ HERO (fundo: cenário do jogo)                                │
│  [logo alado]                          ┌──────┐  ┌──────┐    │
│  H1: proposta de valor                 │ tela │  │ tela │    │
│  1 frase de apoio                      │ menu │  │ jogo │    │
│  [Selo Google Play] [Experimente aqui] └──────┘  └──────┘    │
├──────────────────────────────────────────────────────────────┤
│ Grátis, com anúncios · Joga offline · Sem cadastro · Tutorial│
├──────────────────────────────────────────────────────────────┤
│ #demo  Experimente agora                                     │
│  Como jogar            ┌ 🚩 5   00:00   [Reiniciar] ┐       │
│  1. Toque para revelar │ . . . . . .                 │       │
│  2. Leia os números    │ . . . . . .    (6×6)        │       │
│  3. Marque as minas    │ . . . . . .                 │       │
│  Controles             └ [Modo bandeira]  mensagem   ┘       │
├──────────────────────────────────────────────────────────────┤
│ #features  Uma seção por recurso, alternando os lados        │
│  [tela]  texto   /   texto  [tela]                           │
├──────────────────────────────────────────────────────────────┤
│ #screenshots  Galeria com legendas em HTML                   │
├──────────────────────────────────────────────────────────────┤
│ #video  (só existe quando houver link do YouTube)            │
├──────────────────────────────────────────────────────────────┤
│ Perguntas frequentes: 3 itens + "Ver todas"                  │
├──────────────────────────────────────────────────────────────┤
│ #download  Chamada final + selo Google Play                  │
├──────────────────────────────────────────────────────────────┤
│ Rodapé                                                       │
└──────────────────────────────────────────────────────────────┘
```

### 4.2 Início, celular

```text
┌──────────────────────┐
│ [logo] [Play]    [≡] │
├──────────────────────┤
│     [logo alado]     │
│  H1                  │
│  frase de apoio      │
│  [Selo Google Play]  │  ← visível sem rolagem
│  Experimente aqui    │
│     ┌────────┐       │
│     │  tela  │       │
│     └────────┘       │
├──────────────────────┤
│ fatos (2×2)          │
│ demonstração         │
│ como jogar           │
│ recursos (empilhados)│
│ galeria (deslizante) │
│ FAQ · CTA · rodapé   │
└──────────────────────┘
```

### 4.3 Seções de recursos

| # | Recurso | Conteúdo confirmado | Imagem necessária |
|---|---|---|---|
| 1 | Três desafios | Fácil, Médio e Difícil; grade e minas calculadas conforme a tela | Menu |
| 2 | Começo seguro | A primeira célula e as vizinhas não têm minas; áreas vazias abrem em cascata | Partida no início |
| 3 | Bandeiras | Toque longo ou modo bandeira | Partida com bandeiras |
| 4 | Aprenda jogando | Tutorial interativo de 6 passos | Tutorial |
| 5 | Seu progresso | Vitórias, derrotas, taxa e melhor tempo por nível | Estatísticas (**falta capturar**) |
| 6 | Claro ou escuro | Alternância de tema | Partida nos dois temas |

Depois das seis, um bloco compacto: 6 opções de idioma, vibração, células descritas para leitor de tela.

Os diferenciais aparecem na faixa de fatos e nestas seções, sem uma seção extra que repita o texto.

### 4.4 Demonstração: estados

| Estado | O que aparece |
|---|---|
| Inicial | Tabuleiro fechado, contador 5, tempo 00:00, aviso "Demonstração" |
| Jogando | Tempo correndo a partir da primeira célula aberta |
| Vitória | Mensagem, tempo, "Jogar de novo" e selo Google Play |
| Derrota | Minas reveladas, "Tentar de novo" e selo Google Play |
| Sem JavaScript | Captura real de uma partida e o selo Google Play |

As mensagens aparecem junto ao tabuleiro, sem janela sobreposta.

### 4.5 FAQ

```text
[cabeçalho]
H1 Perguntas frequentes
[índice das categorias]
Categoria
  ▸ pergunta (<details>)
  ▸ pergunta
...
Não encontrou? [Falar com o suporte]
[chamada para download]  [rodapé]
```

### 4.6 Suporte

```text
[cabeçalho]
H1 Suporte
1. Veja primeiro o FAQ            [Abrir FAQ]
2. Ao escrever, informe:
   - modelo do aparelho e versão do Android
   - versão do app (menu → Definições → Sobre o App → Versão)
   - dificuldade e o que aconteceu
   - captura de tela, se possível
3. Contato: endereço visível + [Enviar e-mail] (assunto preenchido)
[rodapé]
```

### 4.7 Política de privacidade

```text
[cabeçalho]
H1 · data da última atualização
[sumário]
1. Quem é o responsável       6. Escolhas sobre anúncios
2. Dados guardados no aparelho 7. Retenção e exclusão
3. Publicidade                 8. Crianças
4. Permissões do Android       9. Este site
5. Compartilhamento           10. Alterações e contato
[rodapé]
```

O texto parte da política atual, mas só é publicado depois de resolvidas as pendências R1 e R4 do diagnóstico.

### 4.8 404

```text
[cabeçalho]
[ícone de mina]  Página não encontrada
[Voltar ao início]   [Ver FAQ]
[rodapé]
```

## 5. Perguntas do FAQ

Todas foram conferidas no código da versão `0.1.11+11`; o app não foi executado.

| Categoria | Pergunta | Base da resposta |
|---|---|---|
| Instalação | Onde baixo o jogo? | Google Play |
| Instalação | É gratuito? | Sim, com anúncios e sem compras no app |
| Instalação | Preciso de internet ou de conta? | Joga offline, sem conta |
| Como jogar | Como se joga? | Revelar todas as células seguras |
| Como jogar | O que significam os números? | Minas nas 8 células ao redor |
| Como jogar | Posso perder no primeiro toque? | Não |
| Como jogar | Como coloco uma bandeira? | Toque longo ou botão de modo bandeira |
| Como jogar | Há um tutorial? | Menu → Como Jogar |
| Níveis e estatísticas | Quais são as dificuldades? | Três no menu e Iniciante pelo tutorial |
| Níveis e estatísticas | Por que a grade muda de um aparelho para outro? | É calculada conforme a tela |
| Níveis e estatísticas | Quais estatísticas são guardadas? | Vitórias, derrotas, taxa e melhor tempo, no aparelho |
| Níveis e estatísticas | Posso apagar as estatísticas? | O app não tem um botão para isso |
| Níveis e estatísticas | Posso continuar uma partida depois? | "Jogar", no menu, sempre começa uma nova |
| Configurações | Como mudo o idioma? | Menu → Definições → Idioma |
| Configurações | Como mudo o tema? | Botão no canto da tela de menu |
| Anúncios | Quando aparecem anúncios? | Podem aparecer ao tocar em "Jogar Novamente" |
| Anúncios | Como mudo minha escolha sobre anúncios? | Menu → Definições → Anúncios personalizados → Revisar |
| Suporte | Como relato um problema? | Página de suporte |

A página inicial repete três: é gratuito, precisa de internet e posso perder no primeiro toque.

Ficam fora até confirmação: versão mínima do Android **[PENDENTE DE CONFIRMAÇÃO]** e qualquer pergunta sobre som.

## 6. Capturas necessárias

Sem moldura e sem texto de divulgação, em PT, EN, ES e IT:

1. Menu (tema escuro).
2. Partida no início, com uma área aberta.
3. Partida com bandeiras.
4. Partida no tema claro e a mesma no escuro.
5. Tutorial.
6. Estatísticas com dados.
7. Vitória.

O cabeçalho da partida mostra a dificuldade em inglês em todos os idiomas (R8). Se for corrigido no app, vale capturar depois.

Enquanto não houver capturas, a implementação usa as gravações e as telas em português como provisórias.

## 7. Pendências

- Capturas da seção 6.
- Selo oficial "Disponível no Google Play" em cada idioma, baixado da página de marca do Google.
- Link do vídeo no YouTube.
- Confirmação do canal de suporte (premissa: o e-mail exibido no app).
- Redes de anúncios e revisão da política.
- Subdomínio.
