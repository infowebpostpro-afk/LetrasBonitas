import {
  boldItalicSerif,
  boldScript,
  italicSerif,
  script,
} from "./mappings/alphabets";
import type { CharMap } from "./transforms";

export const SPANISH_UPPERCASE = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "Ñ",
  "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
] as const;

export const SPANISH_LOWERCASE = [
  "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "ñ",
  "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
] as const;

export const SPANISH_VOWELS_UPPER = ["A", "E", "I", "O", "U"] as const;
export const SPANISH_VOWELS_LOWER = ["a", "e", "i", "o", "u"] as const;

export const SPANISH_ACCENTED_PAIRS: ReadonlyArray<{ upper: string; lower: string; label: string }> = [
  { upper: "Á", lower: "á", label: "A con tilde" },
  { upper: "É", lower: "é", label: "E con tilde" },
  { upper: "Í", lower: "í", label: "I con tilde" },
  { upper: "Ó", lower: "ó", label: "O con tilde" },
  { upper: "Ú", lower: "ú", label: "U con tilde" },
  { upper: "Ü", lower: "ü", label: "U con diéresis" },
  { upper: "Ñ", lower: "ñ", label: "Ñ" },
];

export const SPANISH_CORE_CHAR_MAPS: Record<string, CharMap> = {
  "cursive-mathematical-script": script,
  "cursive-bold-script": boldScript,
  "cursive-light-script": italicSerif,
  "cursive-bold-light-script": boldItalicSerif,
};

export const SPANISH_STYLE_LABELS: Record<string, string> = {
  "cursive-mathematical-script": "Cursiva clásica (script)",
  "cursive-bold-script": "Cursiva negrita (bold script)",
  "cursive-light-script": "Itálica (italic)",
  "cursive-bold-light-script": "Itálica negrita (bold italic)",
};

const SPANISH_DIACRITIC_BASES: Record<string, { base: string; mark: string }> = {
  Á: { base: "A", mark: "\u0301" },
  É: { base: "E", mark: "\u0301" },
  Í: { base: "I", mark: "\u0301" },
  Ó: { base: "O", mark: "\u0301" },
  Ú: { base: "U", mark: "\u0301" },
  Ü: { base: "U", mark: "\u0308" },
  Ñ: { base: "N", mark: "\u0303" },
  á: { base: "a", mark: "\u0301" },
  é: { base: "e", mark: "\u0301" },
  í: { base: "i", mark: "\u0301" },
  ó: { base: "o", mark: "\u0301" },
  ú: { base: "u", mark: "\u0301" },
  ü: { base: "u", mark: "\u0308" },
  ñ: { base: "n", mark: "\u0303" },
};

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("es", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Transform a single character or Spanish text using a CharMap or fallback transform,
 * composing diacritics (U+0301, U+0303, U+0308) when a base mapping exists and
 * preserving original characters, surrogate pairs, and emojis otherwise.
 * Never applies NFKC/NFKD to output.
 */
export function transformSpanishText(
  input: string,
  styleIdOrMap: string | CharMap,
  fallbackTransform?: (text: string) => string,
): string {
  const charMap =
    typeof styleIdOrMap === "string"
      ? SPANISH_CORE_CHAR_MAPS[styleIdOrMap]
      : styleIdOrMap;

  const graphemes = splitGraphemes(input);
  return graphemes
    .map((grapheme) => {
      const nfc = grapheme.normalize("NFC");
      const diacritic = SPANISH_DIACRITIC_BASES[nfc];

      if (diacritic) {
        if (charMap) {
          const styledBase = charMap[diacritic.base];
          if (styledBase && styledBase !== diacritic.base) {
            return `${styledBase}${diacritic.mark}`;
          }
          return nfc;
        }
        return nfc;
      }

      if (charMap) {
        return charMap[nfc] ?? grapheme;
      }

      if (fallbackTransform) {
        try {
          return fallbackTransform(nfc);
        } catch {
          return grapheme;
        }
      }

      return grapheme;
    })
    .join("");
}

