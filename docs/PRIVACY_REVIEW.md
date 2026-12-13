# Revisão da política de privacidade

2026-12-13. Rascunho em `src/content/privacy/{pt,en,es,it}.md`. Para ler formatado: `npm run dev` e abrir `/privacy/`.

**Não está publicado.** Depois de aprovar, mude `privacyApproved` para `true` em `src/config/site.ts`.

Este documento não é parecer jurídico. Vale uma revisão por quem conheça LGPD, GDPR e as regras da Google Play.

## O que mudou em relação à política atual

| Tema | Política atual | Rascunho | Base |
|---|---|---|---|
| Redes de anúncios | Só Unity Ads | Unity Ads e ironSource Ads | Informado pelo responsável |
| Recusar personalização no Android | Manda **desativar** “Cancelar personalização” | Manda **ativar** | A instrução atual está invertida |
| Backup do Android | Não cita | Avisa que o sistema pode incluir os dados no backup | O app não desativa o backup automático no manifesto |
| Retenção na Unity | “Até 12 meses” | Sem prazo, remete à política da Unity | Na página da Unity, o prazo de 12 meses aparece ligado a dados de crianças; confirmar |
| Este site | Não se aplica | Sem cookies nem análise; GitHub registra IP | Código do site e hospedagem no GitHub Pages |

## Para confirmar

- [ ] O texto das quatro versões, em especial as seções 3, 6 e 8.
- [ ] A faixa etária declarada na Google Play é compatível com “não direcionado a menores de 13 anos”.
- [ ] Recusar os anúncios personalizados desliga **todos** os anúncios. É o que o código faz; se não for intencional, o app precisa mudar antes.
- [ ] O backup automático do Android é desejado. Para impedir, o app usa `android:allowBackup="false"`.

## Fora deste site, também precisa de correção

- [ ] A política publicada em `leankar-dev.github.io`, que o app e a Google Play usam hoje, ainda cita só a Unity Ads.
- [ ] O formulário Segurança dos Dados na Play Console deve considerar a ironSource Ads. Não consegui consultar o formulário.
- [ ] A versão em francês da política atual, que o site não cobre.
