import { describe, expect, it } from 'vitest';
import { metadata } from '@/app/simbolos/page';
import {
  EMOJI_SYMBOL_CATEGORIES,
  GENERAL_SYMBOLS,
  MASTER_CATEGORIES,
  READY_COMBOS,
  TEXT_SYMBOL_CATEGORIES,
  getBalancedTextSymbols,
  getEmojiSymbols,
  getKaomojiSymbols,
  searchMasterSymbols,
} from '@/lib/unicode/generalSymbolsData';

describe('Símbolos para Copiar y Pegar (/simbolos/)', () => {
  it('defines accurate SEO metadata, canonical URL, OpenGraph, and Twitter', () => {
    expect(metadata.title).toBe('Símbolos para Copiar y Pegar ♡ ★ ✓ → | Todos los Tipos');
    expect(metadata.description).toBe(
      'Encuentra símbolos para copiar y pegar: corazones, estrellas, flechas, checks y caracteres especiales. Busca, combina y copia tus favoritos con un clic.'
    );
    expect(metadata.alternates?.canonical).toBe('https://letrasbonits.com/simbolos/');
    expect(metadata.openGraph?.title).toBe(
      'Símbolos para Copiar y Pegar ♡ ★ ✓ → | Todos los Tipos'
    );
    expect(metadata.openGraph?.description).toBe(
      'Encuentra símbolos para copiar y pegar: corazones, estrellas, flechas, checks y caracteres especiales. Busca, combina y copia tus favoritos con un clic.'
    );
    expect(metadata.openGraph?.url).toBe('https://letrasbonits.com/simbolos/');
    expect((metadata.twitter as { title?: string })?.title).toBe(
      'Símbolos para Copiar y Pegar ♡ ★ ✓ → | Todos los Tipos'
    );
  });

  it('starts default Símbolos mode with diverse text symbols rather than colorful emojis', () => {
    const textSymbols = getBalancedTextSymbols();
    expect(textSymbols.length).toBeGreaterThan(100);
    // First 14 items should span multiple text-symbol categories and exclude emojis/kaomoji
    const firstCategories = new Set(textSymbols.slice(0, 14).map(s => s.category));
    expect(firstCategories.size).toBeGreaterThanOrEqual(10);
    expect(textSymbols.every(s => TEXT_SYMBOL_CATEGORIES.has(s.category))).toBe(true);
    expect(textSymbols.some(s => s.category === 'emojis')).toBe(false);
    expect(textSymbols.some(s => s.category === 'kaomoji')).toBe(false);
  });

  it('keeps emoji and kaomoji collections accessible in their respective modes', () => {
    const emojis = getEmojiSymbols();
    const kaomojis = getKaomojiSymbols();
    expect(emojis.length).toBeGreaterThan(50);
    expect(emojis.every(s => EMOJI_SYMBOL_CATEGORIES.has(s.category))).toBe(true);
    expect(kaomojis.length).toBeGreaterThanOrEqual(25);
    expect(kaomojis.every(s => s.category === 'kaomoji')).toBe(true);
  });

  it('partitions categories cleanly without leaving uncategorized symbols', () => {
    for (const sym of GENERAL_SYMBOLS) {
      const inText = TEXT_SYMBOL_CATEGORIES.has(sym.category);
      const inEmoji = EMOJI_SYMBOL_CATEGORIES.has(sym.category);
      const inKaomoji = sym.category === 'kaomoji';
      expect(inText || inEmoji || inKaomoji).toBe(true);
    }
    expect(MASTER_CATEGORIES.length).toBeGreaterThan(20);
    expect(READY_COMBOS.length).toBeGreaterThanOrEqual(30);
  });

  it('supports accent-insensitive and category-filtered search', () => {
    const corazonResults = searchMasterSymbols('corazon', 'todos');
    expect(corazonResults.length).toBeGreaterThan(0);

    const estrellaResults = searchMasterSymbols('estrella', 'estrellas');
    expect(estrellaResults.length).toBeGreaterThan(0);
    expect(estrellaResults.every(s => s.category === 'estrellas')).toBe(true);
  });
});

