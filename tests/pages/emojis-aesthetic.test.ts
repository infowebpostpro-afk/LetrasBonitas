import { describe, it, expect } from 'vitest';
import {
  AESTHETIC_VIBES,
  AESTHETIC_COLOR_PALETTES,
  generateAestheticCombo,
  searchAestheticContent,
  ALL_READY_COMBOS,
} from '@/lib/unicode/aestheticEmojiData';
import { metadata } from '@/app/emojis/aesthetic/page';

describe('Emojis Aesthetic (/emojis/aesthetic/)', () => {
  it('should have all 12 aesthetic vibes defined including baddie', () => {
    expect(AESTHETIC_VIBES.length).toBe(12);
    const ids = AESTHETIC_VIBES.map(v => v.id);
    expect(ids).toContain('coquette');
    expect(ids).toContain('soft');
    expect(ids).toContain('celestial');
    expect(ids).toContain('dark-academia');
    expect(ids).toContain('cottagecore');
    expect(ids).toContain('y2k');
    expect(ids).toContain('dark');
    expect(ids).toContain('ocean');
    expect(ids).toContain('nature');
    expect(ids).toContain('romantic');
    expect(ids).toContain('minimal');
    expect(ids).toContain('baddie');
  });

  it('should have 6 color palettes including morado', () => {
    const colorIds = AESTHETIC_COLOR_PALETTES.map(c => c.id);
    expect(colorIds).toEqual(['rosa', 'blanco', 'azul', 'negro', 'verde', 'morado']);
  });

  it('should interleave ALL_READY_COMBOS so the first 12 represent diverse aesthetics', () => {
    const first12Vibes = new Set(ALL_READY_COMBOS.slice(0, 12).map(c => c.vibe));
    expect(first12Vibes.size).toBe(12);
    const uniqueCombos = new Set(ALL_READY_COMBOS.map(c => c.combo));
    expect(uniqueCombos.size).toBe(ALL_READY_COMBOS.length);
  });

  it('should generate combinations of specified lengths', () => {
    [2, 3, 4, 5].forEach(len => {
      const combo = generateAestheticCombo('coquette', len, 'solo-emojis');
      const items = combo.split(' ').filter(Boolean);
      expect(items.length).toBe(len);
    });
  });

  it('should generate combinations with symbols in emojis-simbolos mode', () => {
    const combo = generateAestheticCombo('celestial', 4, 'emojis-simbolos');
    const items = combo.split(' ').filter(Boolean);
    expect(items.length).toBeGreaterThanOrEqual(3);
  });

  it('should search by color palette and Spanish aliases (case & accent insensitive)', () => {
    const rosaSearch = searchAestheticContent('rosa');
    expect(rosaSearch.combos.length).toBeGreaterThan(0);
    expect(rosaSearch.emojis.length).toBeGreaterThan(0);

    const moradoSearch = searchAestheticContent('lila');
    expect(moradoSearch.combos.length).toBeGreaterThan(0);

    const monoSearch = searchAestheticContent('MOÑO');
    expect(monoSearch.emojis.some(e => e.char === '🎀')).toBe(true);

    const corazonSearch = searchAestheticContent('corazón blanco');
    expect(corazonSearch.emojis.some(e => e.char === '🤍')).toBe(true);

    const kawaiiSearch = searchAestheticContent('peluche');
    expect(kawaiiSearch.emojis.some(e => e.char === '🧸')).toBe(true);

    const oceanoSearch = searchAestheticContent('océano');
    expect(oceanoSearch.combos.length).toBeGreaterThan(0);
  });

  it('should include all newly requested combinations', () => {
    const combos = new Set(ALL_READY_COMBOS.map(c => c.combo));
    const expectedNewCombos = [
      '🎀 🪞 🌷',
      '🐰 🍓 🧸',
      '🌙 🪐 💫',
      '🕸️ 🖤 🥀',
      '💿 🪩 🎧',
      '🤍 🕊️',
      '🌱 🍄 🌻',
      '🐚 🫧 🪸',
      '🕶️ 💋 🖤',
      '🌹 💌 ✨',
      '📜 🕯️ 🪶',
      '🧺 🌼 🍯',
    ];
    for (const c of expectedNewCombos) {
      expect(combos.has(c)).toBe(true);
    }
  });

  it('should have updated SEO metadata', () => {
    expect(metadata.title).toBe('Emojis Aesthetic para Copiar y Pegar 🎀 + Combos');
    expect(metadata.description).toBe(
      'Copia emojis aesthetic 🎀, crea combinaciones coquette, cute y dark o personaliza tus combos con nuestro generador para Instagram, TikTok y WhatsApp.'
    );
    expect(metadata.alternates?.canonical).toBe('https://letrasbonits.com/emojis/aesthetic/');
    expect(metadata.openGraph?.title).toBe('Emojis Aesthetic para Copiar y Pegar 🎀 + Combos');
    expect(metadata.openGraph?.description).toBe(
      'Copia emojis aesthetic 🎀, crea combinaciones coquette, cute y dark o personaliza tus combos con nuestro generador para Instagram, TikTok y WhatsApp.'
    );
    expect(metadata.openGraph?.url).toBe('https://letrasbonits.com/emojis/aesthetic/');
  });
});
