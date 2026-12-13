import type { Dictionary } from './pt';

type Category = keyof Dictionary['faq']['categories'];
type Item = keyof Dictionary['faq']['items'];

/** Que pergunta aparece em que categoria, na ordem de exibição. */
export const faqGroups: Record<Category, Item[]> = {
  install: ['download', 'price', 'offline'],
  play: ['rules', 'numbers', 'firstTap', 'flag', 'tutorial'],
  levels: ['difficulties', 'gridSize', 'stats', 'resetStats', 'resume'],
  settings: ['language', 'theme'],
  ads: ['adsWhen', 'adsChoice'],
  help: ['report'],
};
