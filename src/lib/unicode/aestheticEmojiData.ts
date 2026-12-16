// Curated Aesthetic Emoji & Combo Dataset for LetrasBonitas
// Provides controlled theme palettes, aesthetic symbols, and ready-made combinations

export type AestheticVibeId =
  | 'coquette'
  | 'soft'
  | 'celestial'
  | 'dark-academia'
  | 'cottagecore'
  | 'y2k'
  | 'dark'
  | 'ocean'
  | 'nature'
  | 'romantic'
  | 'minimal'
  | 'baddie';

export interface AestheticVibe {
  id: AestheticVibeId;
  name: string;
  icon: string;
  description: string;
  emojis: string[];
  symbols: string[];
  combos: string[];
  tags: string[];
}

export interface ReadyComboItem {
  id: string;
  combo: string;
  vibe: AestheticVibeId;
  vibeName: string;
  tags: string[];
}

export const AESTHETIC_VIBES: AestheticVibe[] = [
  {
    id: 'coquette',
    name: 'Coquette',
    icon: '🎀',
    description: 'Estética delicada, lazos, romance vintage y tonos suaves.',
    emojis: ['🎀', '🩰', '🤍', '🦢', '🕯️', '💌', '🌷', '🪞', '🩷', '🍰', '🪽', '🍓', '🌸'],
    symbols: ['୨୧', '𐙚', '♡', '⋆', '✧', 'ʚɞ', '˚₊·'],
    combos: [
      '🎀 🩰 🤍',
      '🎀 🪞 🌷',
      '୨୧ 🩰 🩷',
      '💌 🦢 ✧',
      '𐙚 🍓 🤍',
      '🦢 🎀 🕯️',
      '💌 🌷 🩷',
      '🎀 🪞 🦢',
      '🤍 🩰 🌸',
      '୨୧ 🎀 🤍 ୨୧',
      '🎀 🩰 🤍 🦢',
      '𐙚 🎀 🩰 𐙚',
      '🍰 🎀 🩰 🩷',
      '🪞 🌷 🕯️ 🦢',
    ],
    tags: ['lazo', 'mono', 'cinta', 'coquette', 'rosa', 'ballet', 'cisne', 'tierno', 'chica', 'vintage'],
  },
  {
    id: 'soft',
    name: 'Soft y Cute',
    icon: '🌸',
    description: 'Tonos pasteles, ositos, nubes, flores y dulzura visual.',
    emojis: ['🌸', '🧸', '🫧', '☁️', '🩷', '🌷', '🍓', '🐰', '🤍', '🦋', '✨', '🍰', '🧁', '🐻', '🍯', '🌼', '🍒', '🐱', '🐥'],
    symbols: ['❀', '⋆', '✿', '｡:°', '♡', '⋆｡°✩', '˗ˏˋ ♡ ˎˊ˗'],
    combos: [
      '🌸 🧸 🫧',
      '🐰 🍓 🧸',
      '🐻 🍯 🌼',
      '🍒 🐱 🎀',
      '🐥 🌷 🫧',
      '☁️ 🩷 🌷',
      '🍓 🎀 🧸',
      '🌷 🐰 🤍',
      '🦋 🌸 ✨',
      '☁️ 🧸 🌸',
      '🌸 🫧 🩷 🌷',
      '🧸 🍓 🍰 🌸',
      '🐰 ☁️ 🫧 🌷',
      '🌸 ⋆ 🧸 ⋆ 🌸',
    ],
    tags: ['soft', 'cute', 'kawaii', 'oso', 'osito', 'peluche', 'conejo', 'fresa', 'miel', 'nube', 'flores', 'dulce', 'tierno', 'pastel'],
  },
  {
    id: 'celestial',
    name: 'Celestial',
    icon: '🌙',
    description: 'Lunas, estrellas, planetas, galaxias y noche mágica.',
    emojis: ['🌙', '⭐', '✨', '🪐', '☁️', '💫', '🌌', '🔮', '🦋', '🌠', '🌑', '🪽', '🩵'],
    symbols: ['☾', '⋆', '✦', '✧', '⋆｡°✩', '✩', '★', '༊*·˚'],
    combos: [
      '🌙 ✨ 🪐',
      '🌙 🪐 💫',
      '☾ ✦ 🌌',
      '⭐ ☁️ 🪐',
      '⋆ 🌙 🩵',
      '☁️ 🌙 ⭐',
      '🌌 💫 🌙',
      '🔮 ✨ 🪐',
      '🌙 🦋 ✨',
      '☾ ⋆ ✦ ✨',
      '🪐 🌙 ✨ 💫',
      '☁️ 🌙 🪐 🌌',
      '⭐ 🌙 🔮 ✨',
      '⋆｡°✩ 🌙 🪐 ✩°｡⋆',
    ],
    tags: ['luna', 'estrellas', 'brillo', 'destellos', 'cielo', 'noche', 'planeta', 'espacio', 'galaxia', 'magia', 'celestial'],
  },
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    icon: '📚',
    description: 'Libros, café, velas, lluvia, arquitectura y estudio clásico.',
    emojis: ['📚', '☕', '🕯️', '🖋️', '🦉', '🏛️', '🌧️', '🖤', '📜', '📖', '🕰️', '♟️', '🎻', '🪶', '🍂', '🤎'],
    symbols: ['†', '·', '✒', '❖', '⚜', '✧'],
    combos: [
      '📚 ☕ 🕯️',
      '📜 🕯️ 🪶',
      '📚 🍂 ☕',
      '🕰️ 📖 🤎',
      '🖋️ 🏛️ 🌧️',
      '📖 🖋️ 🌧️',
      '🏛️ 📚 🕯️',
      '☕ 📜 🖤',
      '🦉 📖 🌙',
      '📚 🕰️ 🕯️ ☕',
      '🏛️ 📜 🖋️ 📖',
      '🌧️ ☕ 📚 ♟️',
      '🎻 📖 🕯️ 🏛️',
      '☕ 📚 🏛️ 🌧️',
    ],
    tags: ['libros', 'estudiar', 'cafe', 'vela', 'lluvia', 'clasico', 'escritura', 'museo'],
  },
  {
    id: 'cottagecore',
    name: 'Cottagecore',
    icon: '🍄',
    description: 'Naturaleza rural, setas, cestas campestres, té y flores silvestres.',
    emojis: ['🍄', '🌿', '🧺', '🌻', '🐝', '🍓', '🌾', '🫖', '🌼', '🐌', '🍞', '🍯', '🐸', '🪵', '🌱'],
    symbols: ['☘', '✿', '𓇢𓆸', 'ꕥ', '❀', '⋆'],
    combos: [
      '🍄 🌿 🧺',
      '🧺 🌼 🍯',
      '🍓 🌻 🐝',
      '🍄 🐌 🌱',
      '🫖 🍞 🌿',
      '🌻 🐝 🌾',
      '🍓 🌿 🫖',
      '🌼 🧺 🐌',
      '🍞 🌻 🍯',
      '🍄 🧺 🌼 🌿',
      '🐝 🌻 🍯 🧺',
      '🫖 🍓 🌿 🍞',
      '🌾 🍄 🌻 🫖',
      '🐸 🍄 🌿 🧺',
    ],
    tags: ['campo', 'setas', 'flores', 'naturaleza', 'miel', 'abeja', 'te', 'bosque'],
  },
  {
    id: 'y2k',
    name: 'Y2K',
    icon: '🪩',
    description: 'Estética retro digital, discoteca, nostalgia de los 2000s y brillo.',
    emojis: ['🪩', '💿', '🎧', '📸', '⭐', '💖', '👾', '💫', '🕶️', '💅', '🛸', '⚡', '💻', '💜', '🛼', '✨'],
    symbols: ['★', '✦', '✮', '˚₊·', '✰', '✧'],
    combos: [
      '🪩 💿 ⭐',
      '💿 🪩 🎧',
      '📸 💖 ⭐',
      '💻 👾 💜',
      '🛼 ✨ 💿',
      '🎧 💖 📸',
      '💿 🩷 ✨',
      '👾 ⭐ 🎧',
      '🪩 💫 💖',
      '💿 🪩 🎧 ⭐',
      '💖 📸 🎧 🪩',
      '⭐ 🛸 💿 👾',
      '🎧 🪩 🕶️ 💿',
      '★ 🪩 💿 💖 ★',
    ],
    tags: ['disco', 'cd', 'camara', 'musica', 'retro', '2000', 'brillo', 'cyber'],
  },
  {
    id: 'dark',
    name: 'Dark',
    icon: '🖤',
    description: 'Corazones negros, cadenas, lunas sombrías y flores marchitas.',
    emojis: ['🖤', '🌙', '🥀', '⛓️', '🌑', '🦇', '🔮', '🌧️', '🕷️', '🕯️', '💀', '🗡️', '🕸️'],
    symbols: ['†', '☠', '☾', '🕷', '⛓', '❖', '✦', '♠'],
    combos: [
      '🖤 🌙 🥀',
      '🕸️ 🖤 🥀',
      '🌑 🦇 ✦',
      '🕯️ ⛓️ 🌙',
      '♠ 🥀 🖤',
      '⛓️ 🖤 🌑',
      '🥀 🕯️ 🖤',
      '🦇 🌙 🖤',
      '🔮 🖤 🌧️',
      '🌑 🦇 🖤',
      '⛓️ 🖤 🥀 🌙',
      '💀 🖤 🕯️ 🥀',
      '🦇 ⛓️ 🖤 🌑',
      '† 🖤 🥀 ⛓️ †',
    ],
    tags: ['negro', 'oscuro', 'goth', 'luna', 'rosa marchita', 'cadena', 'misterio'],
  },
  {
    id: 'ocean',
    name: 'Ocean',
    icon: '🌊',
    description: 'Olas, conchas, delfines, agua cristalina y brisa marina.',
    emojis: ['🐚', '🌊', '🫧', '🐬', '🪸', '🦢', '☀️', '🏝️', '🐠', '🐋', '🥥', '💙', '🩵', '🪼', '✨'],
    symbols: ['𓇼', '𓆉', '∘°', '≋', '✧', '⋆'],
    combos: [
      '🐚 🌊 🫧',
      '🐚 🫧 🪸',
      '🌊 🐬 🩵',
      '🪼 🐚 ✨',
      '🐠 🌊 ☀️',
      '🌊 🐬 💙',
      '🫧 🐚 🪸',
      '🐬 🫧 🌊 🐚',
      '🏝️ 🌊 ☀️ 🐚',
      '💙 🫧 🌊',
      '🐠 🪸 🫧 🐬',
      '🐚 𓇼 🫧 🌊',
      '🌊 🐋 💙 🫧',
      '☀️ 🏝️ 🐚 🌊',
    ],
    tags: ['mar', 'oceano', 'playa', 'agua', 'delfin', 'concha', 'azul', 'verano', 'olas'],
  },
  {
    id: 'nature',
    name: 'Nature',
    icon: '🌿',
    description: 'Hojas verdes, té verde, plantas, frescura botánica y calma.',
    emojis: ['🌿', '🍃', '🍀', '🌱', '🐢', '🍵', '🌲', '🌸', '🍂', '🌵', '🪴', '🎋', '🍄', '🌻', '🐝', '🦋', '🌼', '🌷', '☀️'],
    symbols: ['☘', '⚘', '𓇢', '🌱', '❀', '·'],
    combos: [
      '🌿 🍵 🍃',
      '🌱 🍄 🌻',
      '🍃 🐝 🌿',
      '🦋 🌼 🌱',
      '🌷 🪴 ☀️',
      '🍀 🌱 🐢',
      '🍃 🌿 ☁️',
      '🌱 🍃 🌿 🍵',
      '🌲 🌿 🍃 🍀',
      '🪴 🍵 🌿 🍃',
      '🎋 🌱 🍀 🍵',
      '🌿 ☘ 🍃 🍵',
      '🐢 🍃 🌿 🌱',
      '🌸 🌿 🍃 🪴',
    ],
    tags: ['verde', 'naturaleza', 'planta', 'hoja', 'te', 'calma', 'botanica', 'fresco', 'zen', 'mariposa'],
  },
  {
    id: 'romantic',
    name: 'Romantic',
    icon: '💕',
    description: 'Cartas de amor, rosas rojas, flechas de cupido y romance.',
    emojis: ['💌', '🌹', '💖', '🏹', '🌷', '💍', '🍫', '🥂', '🕊️', '💕', '💋', '❤️', '✨', '🩷', '💐', '🥰', '🌸'],
    symbols: ['♡', '❦', '❧', 'ʚɞ', 'ღ', '♥'],
    combos: [
      '💌 🌷 🩷',
      '🌹 💌 ✨',
      '❤️ 🌷 ♡',
      '🩷 🕊️ 💐',
      '🥰 🌸 💕',
      '🎀 💌 🌷',
      '🌹 🕊️ 🤍',
      '💌 🏹 💖',
      '🌷 🍫 💌 💕',
      '🥂 🌹 💌 🕊️',
      '💍 💌 🌹 💖',
      '♡ 💌 🌹 🕊️ ♡',
      '🏹 💕 💌 🌷',
      '💋 🌹 💖 💌',
    ],
    tags: ['amor', 'carta', 'rosa', 'romance', 'pareja', 'san valentin', 'corazon'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    icon: '✨',
    description: 'Combinaciones cortas, equilibradas, limpias y directas.',
    emojis: ['🤍', '✨', '🌙', '☁️', '🎀', '🌿', '🪐', '🫧', '🕯️', '🕊️'],
    symbols: ['·', '⋆', '♡', '✦', '✧', '—'],
    combos: [
      '🤍 ✨',
      '🤍 🕊️',
      '⋆ ☁️',
      '🌿 ♡',
      '✧ 🌙',
      '🌙 ☁️',
      '🎀 🤍',
      '🌿 ☁️',
      '🪐 ✨',
      '⋆ 🌙',
      '♡ 🎀',
      '✦ 🤍',
      '☁️ 🤍',
      '🕊️ ✨',
      '🫧 🤍',
      '🕯️ ✨',
    ],
    tags: ['minimal', 'minimalista', 'simple', 'corto', 'dos emojis', 'limpio', 'elegante', 'blanco'],
  },
  {
    id: 'baddie',
    name: 'Baddie',
    icon: '🕶️',
    description: 'Estética llamativa con moda, lujo, brillo y actitud.',
    emojis: ['🕶️', '💋', '🖤', '💎', '🔥', '👑', '⭐', '💄', '💅', '🐆', '✨', '⚡'],
    symbols: ['★', '✦', '✧', '⚡', '♡', '❖'],
    combos: [
      '🕶️ 💋 🖤',
      '💎 🔥 👑',
      '🖤 ⭐ 💄',
      '💅 🐆 ✨',
      '🕶️ 🖤 💋',
      '💅 💎 ✨',
      '🐆 👑 🔥',
      '⭐ 💄 🖤',
    ],
    tags: ['baddie', 'moda', 'lujo', 'brillo', 'actitud', 'fuego', 'reina', 'negro'],
  },
];

// Color Palettes
export const AESTHETIC_COLOR_PALETTES = [
  {
    id: 'rosa',
    name: 'Rosa',
    colorHex: '#f472b6',
    emojis: ['🎀', '🩷', '🌸', '🌷', '🍓', '🦩', '💕', '💗', '🩰', '🍰'],
    combos: ['🎀 🩷 🌸', '🍓 🎀 🌷', '🩰 🌸 🩷', '🌷 🦩 🎀 🩷'],
  },
  {
    id: 'blanco',
    name: 'Blanco',
    colorHex: '#e2e8f0',
    emojis: ['🤍', '☁️', '🕊️', '🦢', '🫧', '🪽', '🕯️', '🐇', '❄️', '🐚'],
    combos: ['🤍 🦢 ☁️', '🕊️ 🤍 🫧', '☁️ 🪽 🤍', '🦢 🤍 🕯️ 🫧'],
  },
  {
    id: 'azul',
    name: 'Azul',
    colorHex: '#38bdf8',
    emojis: ['💙', '🌊', '🫐', '🐬', '🌀', '🧊', '🫧', '🐳', '🌧️', '💎'],
    combos: ['🌊 🐬 💙', '🫐 🧊 💙', '💙 🫧 🌊', '🐬 🫧 🌊 💙'],
  },
  {
    id: 'negro',
    name: 'Negro',
    colorHex: '#334155',
    emojis: ['🖤', '🌑', '🦇', '🕷️', '🥀', '⛓️', '💀', '🕶️', '🐈‍⬛', '♟️'],
    combos: ['🖤 🥀 🌙', '🌑 🦇 🖤', '⛓️ 🖤 🥀', '🦇 🖤 ⛓️ 🌑'],
  },
  {
    id: 'verde',
    name: 'Verde',
    colorHex: '#4ade80',
    emojis: ['🌿', '🍃', '🍀', '🌱', '🐢', '🍵', '🌲', '🍏', '🥑', '🐸'],
    combos: ['🌿 🍵 🍃', '🍀 🌱 🐢', '🍃 🌿 ☁️', '🌱 🍃 🌿 🍵'],
  },
  {
    id: 'morado',
    name: 'Morado',
    colorHex: '#a855f7',
    emojis: ['💜', '🪻', '🔮', '🍇', '🦄', '👾', '🌙', '✨', '☂️', '🦋'],
    combos: ['💜 🌙 ✨', '🪻 ☁️ 🤍', '🍇 💜 ⋆', '🔮 💜 ✨ 🌙'],
  },
] as const;

// Spanish search aliases for individual emojis and symbols
export const EMOJI_SEARCH_ALIASES: Record<string, string[]> = {
  '🎀': ['lazo', 'mono', 'coquette', 'cinta', 'rosa'],
  '🌙': ['luna', 'noche', 'celestial'],
  '✨': ['brillo', 'destellos', 'estrellas', 'sparkle'],
  '🤍': ['corazon blanco', 'blanco', 'minimal', 'corazon'],
  '🦋': ['mariposa', 'naturaleza', 'cute'],
  '🌸': ['flor', 'flores', 'rosa', 'soft', 'cerezo'],
  '🧸': ['osito', 'oso', 'peluche', 'kawaii', 'cute'],
  '🖤': ['corazon negro', 'dark', 'oscuro', 'negro', 'corazon'],
  '🐚': ['concha', 'playa', 'oceano', 'mar'],
  '💿': ['disco', 'cd', 'retro', 'y2k', 'musica'],
  '♡': ['corazon', 'simbolo', 'corazon de texto'],
  '🌷': ['tulipan', 'flor', 'flores', 'primavera', 'rosa'],
  '🐰': ['conejo', 'conejito', 'kawaii', 'cute'],
  '🐻': ['oso', 'osito', 'kawaii', 'miel'],
  '🐱': ['gato', 'gatito', 'kawaii', 'cute'],
  '🐥': ['pollito', 'kawaii', 'cute'],
  '🍓': ['fresa', 'fruta', 'cute', 'coquette'],
  '🩰': ['ballet', 'zapatillas', 'coquette', 'rosa'],
  '🦢': ['cisne', 'coquette', 'blanco'],
  '🪞': ['espejo', 'coquette'],
  '💌': ['carta', 'amor', 'romantico', 'sobre'],
  '🕯️': ['vela', 'academia', 'dark', 'otono'],
  '📚': ['libros', 'estudiar', 'academia', 'lectura'],
  '☕': ['cafe', 'taza', 'academia', 'otono', 'invierno'],
  '🍄': ['seta', 'hongo', 'cottagecore', 'bosque', 'otono'],
  '🌻': ['girasol', 'flor', 'verano', 'campo'],
  '🌿': ['hoja', 'planta', 'naturaleza', 'verde'],
  '🌊': ['ola', 'mar', 'oceano', 'playa', 'agua'],
  '🐬': ['delfin', 'mar', 'oceano', 'azul'],
  '🪼': ['medusa', 'oceano', 'mar'],
  '🕶️': ['gafas', 'lentes', 'baddie', 'verano'],
  '💋': ['beso', 'labios', 'baddie', 'romantico'],
  '💎': ['diamante', 'baddie', 'lujo', 'azul'],
  '👑': ['corona', 'reina', 'baddie'],
  '💅': ['unas', 'manicura', 'baddie'],
  '💜': ['corazon morado', 'morado', 'lila', 'purpura', 'corazon'],
  '🪻': ['jacinto', 'lavanda', 'lila', 'morado', 'flor'],
  '🔮': ['bola de cristal', 'morado', 'magia', 'celestial'],
  '🍇': ['uvas', 'morado', 'lila'],
  '🦄': ['unicornio', 'morado', 'lila'],
  '❄️': ['copo de nieve', 'nieve', 'invierno', 'frio'],
  '🍁': ['hoja de arce', 'otono'],
  '🍉': ['sandia', 'verano'],
  '☁️': ['nube', 'cielo', 'blanco', 'soft'],
  '🕊️': ['paloma', 'paz', 'blanco', 'minimal'],
  '🥀': ['rosa marchita', 'dark', 'oscuro'],
  '🦇': ['murcielago', 'dark', 'noche'],
  '🕸️': ['telarana', 'dark'],
  '🪩': ['bola de disco', 'fiesta', 'y2k'],
  '🎧': ['auriculares', 'musica', 'y2k'],
  '📸': ['camara', 'foto', 'y2k'],
  '👾': ['alien', 'retro', 'videojuego', 'y2k'],
  '🛼': ['patin', 'patines', 'retro', 'y2k'],
  '✧': ['estrella', 'destello', 'simbolo'],
  '✦': ['estrella', 'brillo', 'simbolo'],
  '⋆': ['estrella', 'simbolo'],
  '☾': ['luna', 'simbolo', 'celestial'],
  '୨୧': ['lazo', 'coquette', 'simbolo'],
  '𐙚': ['lazo', 'coquette', 'simbolo'],
};

function normalizeSearchText(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function buildBalancedReadyCombos(): ReadyComboItem[] {
  const maxLen = Math.max(...AESTHETIC_VIBES.map(v => v.combos.length));
  const seen = new Set<string>();
  const balanced: ReadyComboItem[] = [];

  for (let i = 0; i < maxLen; i++) {
    for (const vibe of AESTHETIC_VIBES) {
      const combo = vibe.combos[i];
      if (!combo || seen.has(combo)) continue;
      seen.add(combo);
      balanced.push({
        id: `${vibe.id}-${i}`,
        combo,
        vibe: vibe.id,
        vibeName: vibe.name,
        tags: [...vibe.tags, vibe.id],
      });
    }
  }

  return balanced;
}

// Flattened, deduplicated, balanced ready-made gallery items
export const ALL_READY_COMBOS: ReadyComboItem[] = buildBalancedReadyCombos();

// Controlled generator
export function generateAestheticCombo(
  vibeId: AestheticVibeId | 'todos',
  length: number = 3,
  type: 'solo-emojis' | 'emojis-simbolos' = 'solo-emojis'
): string {
  const targetVibe = vibeId === 'todos' 
    ? AESTHETIC_VIBES[Math.floor(Math.random() * AESTHETIC_VIBES.length)]
    : AESTHETIC_VIBES.find(v => v.id === vibeId) || AESTHETIC_VIBES[0];

  const pool = [...targetVibe.emojis];
  const symbolPool = [...targetVibe.symbols];

  const selectedItems: string[] = [];

  // Pick without immediate duplicates
  const emojiCount = type === 'emojis-simbolos' ? Math.max(1, length - 1) : length;

  while (selectedItems.length < emojiCount && pool.length > 0) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    const item = pool.splice(randomIndex, 1)[0];
    selectedItems.push(item);
  }

  // If emojis + symbols, add 1 symbol tastefully (prefix/suffix or inner)
  if (type === 'emojis-simbolos' && symbolPool.length > 0) {
    const randomSymbol = symbolPool[Math.floor(Math.random() * symbolPool.length)];
    if (Math.random() > 0.5) {
      selectedItems.push(randomSymbol);
    } else {
      selectedItems.unshift(randomSymbol);
    }
  }

  return selectedItems.join(' ');
}

// Search across aesthetic library
export function searchAestheticContent(query: string): {
  combos: ReadyComboItem[];
  emojis: { char: string; vibeName: string }[];
  symbols: { char: string; vibeName: string }[];
} {
  const clean = normalizeSearchText(query);
  if (!clean) {
    return {
      combos: ALL_READY_COMBOS,
      emojis: AESTHETIC_VIBES.flatMap(v => v.emojis.slice(0, 4).map(char => ({ char, vibeName: v.name }))),
      symbols: AESTHETIC_VIBES.flatMap(v => v.symbols.slice(0, 3).map(char => ({ char, vibeName: v.name }))),
    };
  }

  // Check color palette match (including lila -> morado)
  const paletteQuery = clean === 'lila' || clean === 'purpura' ? 'morado' : clean;
  const matchedPalette = AESTHETIC_COLOR_PALETTES.find(
    p => p.id === paletteQuery || normalizeSearchText(p.name) === paletteQuery
  );
  if (matchedPalette) {
    const colorCombos: ReadyComboItem[] = matchedPalette.combos.map((combo, idx) => ({
      id: `color-${matchedPalette.id}-${idx}`,
      combo,
      vibe: 'soft',
      vibeName: matchedPalette.name,
      tags: [matchedPalette.id, 'color'],
    }));
    return {
      combos: colorCombos,
      emojis: matchedPalette.emojis.map(char => ({ char, vibeName: matchedPalette.name })),
      symbols: ['♡', '⋆', '✦', '✧'].map(char => ({ char, vibeName: matchedPalette.name })),
    };
  }

  // Match characters whose Spanish aliases match the query
  const aliasMatchedChars = new Set<string>();
  for (const [char, aliases] of Object.entries(EMOJI_SEARCH_ALIASES)) {
    if (aliases.some(alias => normalizeSearchText(alias).includes(clean))) {
      aliasMatchedChars.add(char);
    }
  }

  // General tag / vibe / character / alias search
  const matchedVibes = AESTHETIC_VIBES.filter(v =>
    v.id.includes(clean) ||
    normalizeSearchText(v.name).includes(clean) ||
    v.tags.some(t => normalizeSearchText(t).includes(clean))
  );

  const matchedVibeIds = new Set(matchedVibes.map(v => v.id));

  const filteredCombos = ALL_READY_COMBOS.filter(item => {
    if (matchedVibeIds.has(item.vibe)) return true;
    if (item.combo.includes(clean)) return true;
    if (item.tags.some(t => normalizeSearchText(t).includes(clean))) return true;
    const tokens = item.combo.split(' ').filter(Boolean);
    return tokens.some(tok => aliasMatchedChars.has(tok));
  });

  const matchedEmojis: { char: string; vibeName: string }[] = [];
  const matchedSymbols: { char: string; vibeName: string }[] = [];

  AESTHETIC_VIBES.forEach(vibe => {
    if (matchedVibeIds.has(vibe.id)) {
      vibe.emojis.forEach(e => matchedEmojis.push({ char: e, vibeName: vibe.name }));
      vibe.symbols.forEach(s => matchedSymbols.push({ char: s, vibeName: vibe.name }));
    } else {
      vibe.emojis.forEach(e => {
        if (e.includes(clean) || aliasMatchedChars.has(e)) {
          matchedEmojis.push({ char: e, vibeName: vibe.name });
        }
      });
      vibe.symbols.forEach(s => {
        if (s.includes(clean) || aliasMatchedChars.has(s)) {
          matchedSymbols.push({ char: s, vibeName: vibe.name });
        }
      });
    }
  });

  return {
    combos: filteredCombos,
    emojis: matchedEmojis.filter((val, idx, arr) => arr.findIndex(x => x.char === val.char) === idx),
    symbols: matchedSymbols.filter((val, idx, arr) => arr.findIndex(x => x.char === val.char) === idx),
  };
}
