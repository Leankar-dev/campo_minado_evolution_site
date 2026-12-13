import { describe, expect, it } from 'vitest';
import en from '../../src/i18n/en';
import es from '../../src/i18n/es';
import { faqGroups } from '../../src/i18n/faq';
import italian from '../../src/i18n/it';
import pt from '../../src/i18n/pt';

const dictionaries = { pt, en, es, it: italian };

const entries = (value: object, path = ''): [string, string][] =>
  Object.entries(value).flatMap(([key, item]) =>
    typeof item === 'string'
      ? [[`${path}${key}`, item] as [string, string]]
      : entries(item as object, `${path}${key}.`),
  );

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe('traduções', () => {
  it('cada pergunta do FAQ está em uma categoria, uma única vez', () => {
    expect(Object.values(faqGroups).flat().sort()).toEqual(
      Object.keys(pt.faq.items).sort(),
    );
  });

  it.each(Object.entries(dictionaries))(
    '%s tem todos os textos, com os mesmos {valores}',
    (_, dictionary) => {
      const texts = new Map(entries(dictionary));
      for (const [key, reference] of entries(pt)) {
        const text = texts.get(key);
        expect(text, key).toBeTruthy();
        expect(placeholders(text!), key).toEqual(placeholders(reference));
      }
    },
  );
});
