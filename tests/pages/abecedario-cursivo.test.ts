import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { metadata } from "@/app/letras-cursivas/abecedario-cursivo/page";
import { cursiveStyles } from "@/lib/unicode/cursiveStyles";
import {
  SPANISH_LOWERCASE,
  SPANISH_UPPERCASE,
  SPANISH_VOWELS_UPPER,
  transformSpanishText,
} from "@/lib/unicode/spanishAlphabet";

describe("Abecedario Cursivo Page", () => {
  it("defines accurate metadata title, description, and canonical URL", () => {
    expect(metadata.title).toBe("Abecedario Cursivo A-Z y Ñ: Mayúsculas y Minúsculas");
    expect(metadata.description).toBe(
      "Consulta las 27 letras del abecedario cursivo, incluida la Ñ. Copia mayúsculas y minúsculas, elige tu estilo e imprime el alfabeto completo.",
    );
    expect(metadata.alternates?.canonical).toBe(
      "https://letrasbonits.com/letras-cursivas/abecedario-cursivo/",
    );
  });

  it("defines OpenGraph and Twitter social metadata", () => {
    expect(metadata.openGraph?.title).toBe(
      "Abecedario Cursivo A-Z y Ñ: Mayúsculas y Minúsculas",
    );
    expect(metadata.openGraph?.description).toBe(
      "Consulta las 27 letras del abecedario cursivo, incluida la Ñ. Copia mayúsculas y minúsculas, elige tu estilo e imprime el alfabeto completo.",
    );
    expect(metadata.openGraph?.url).toBe(
      "https://letrasbonits.com/letras-cursivas/abecedario-cursivo/",
    );
    expect(metadata.openGraph?.locale).toBe("es");
    expect((metadata.twitter as { card?: string })?.card).toBe("summary");
  });

  it("defines exactly 27 uppercase and 27 lowercase Spanish letters with Ñ after N", () => {
    expect(SPANISH_UPPERCASE.length).toBe(27);
    expect(SPANISH_LOWERCASE.length).toBe(27);
    expect(SPANISH_UPPERCASE.indexOf("Ñ")).toBe(SPANISH_UPPERCASE.indexOf("N") + 1);
    expect(SPANISH_LOWERCASE.indexOf("ñ")).toBe(SPANISH_LOWERCASE.indexOf("n") + 1);
    expect(SPANISH_VOWELS_UPPER).toEqual(["A", "E", "I", "O", "U"]);
  });

  it("produces exact classic script and bold script mappings for all 27 letters", () => {
    const classicUpper = SPANISH_UPPERCASE.map((l) =>
      transformSpanishText(l, "cursive-mathematical-script"),
    ).join(" ");
    expect(classicUpper).toBe(
      "𝒜 ℬ 𝒞 𝒟 ℰ ℱ 𝒢 ℋ ℐ 𝒥 𝒦 ℒ ℳ 𝒩 𝒩̃ 𝒪 𝒫 𝒬 ℛ 𝒮 𝒯 𝒰 𝒱 𝒲 𝒳 𝒴 𝒵",
    );

    const classicLower = SPANISH_LOWERCASE.map((l) =>
      transformSpanishText(l, "cursive-mathematical-script"),
    ).join(" ");
    expect(classicLower).toBe(
      "𝒶 𝒷 𝒸 𝒹 ℯ 𝒻 ℊ 𝒽 𝒾 𝒿 𝓀 𝓁 𝓂 𝓃 𝓃̃ ℴ 𝓅 𝓆 𝓇 𝓈 𝓉 𝓊 𝓋 𝓌 𝓍 𝓎 𝓏",
    );

    const boldUpper = SPANISH_UPPERCASE.map((l) =>
      transformSpanishText(l, "cursive-bold-script"),
    ).join(" ");
    expect(boldUpper).toBe(
      "𝓐 𝓑 𝓒 𝓓 𝓔 𝓕 𝓖 𝓗 𝓘 𝓙 𝓚 𝓛 𝓜 𝓝 𝓝̃ 𝓞 𝓟 𝓠 𝓡 𝓢 𝓣 𝓤 𝓥 𝓦 𝓧 𝓨 𝓩",
    );

    const boldLower = SPANISH_LOWERCASE.map((l) =>
      transformSpanishText(l, "cursive-bold-script"),
    ).join(" ");
    expect(boldLower).toBe(
      "𝓪 𝓫 𝓬 𝓭 𝓮 𝓯 𝓰 𝓱 𝓲 𝓳 𝓴 𝓵 𝓶 𝓷 𝓷̃ 𝓸 𝓹 𝓺 𝓻 𝓼 𝓽 𝓾 𝓿 𝔀 𝔁 𝔂 𝔃",
    );
  });

  it("preserves Spanish accents, precomposed/decomposed input, and emojis without NFKC corruption", () => {
    const inputs = [
      "niño",
      "NIÑO",
      "mañana",
      "María",
      "pingüino",
      "corazón",
      "Árbol",
      "Ñandú",
      "España",
      "acción",
      "hola 👋",
    ];

    for (const word of inputs) {
      const precomposed = transformSpanishText(word, "cursive-bold-script");
      const decomposed = transformSpanishText(word.normalize("NFD"), "cursive-bold-script");
      expect(precomposed).toBe(decomposed);
      expect(precomposed).not.toContain("undefined");
    }

    expect(transformSpanishText("hola 👋", "cursive-bold-script")).toBe("𝓱𝓸𝓵𝓪 👋");
    expect(transformSpanishText("hola", "cursive-bold-script")).toBe("𝓱𝓸𝓵𝓪");
    expect(transformSpanishText("María", "cursive-bold-script")).toBe("𝓜𝓪𝓻𝓲́𝓪");
    expect(transformSpanishText("niño", "cursive-bold-script")).toBe("𝓷𝓲𝓷̃𝓸");
  });

  it("distinguishes N from Ñ in exact Spanish letter search", () => {
    const search = (q: string) =>
      SPANISH_UPPERCASE.filter((l) => l === q.trim().toLocaleUpperCase("es-ES"));
    expect(search("ñ")).toEqual(["Ñ"]);
    expect(search("Ñ")).toEqual(["Ñ"]);
    expect(search("n")).toEqual(["N"]);
    expect(search("N")).toEqual(["N"]);
  });

  it("safely handles Spanish characters across all cursive styles", () => {
    const spanishText = "El abecedario en español incluye ñ, á, é, í, ó, ú y ü.";
    for (const style of cursiveStyles) {
      const transformed = style.transform(spanishText);
      expect(typeof transformed).toBe("string");
      expect(transformed).not.toContain("undefined");
      expect(transformed).not.toContain("NaN");
      expect(transformed.length).toBeGreaterThan(0);
      expect(transformed).toMatch(/[ñÑ]/);
    }
  });

  it("contains no editorial note ('strictly') or malformed '𝒽𝓟𝓁𝒶' example in page source", () => {
    const pageSource = readFileSync(
      resolve(process.cwd(), "src/app/letras-cursivas/abecedario-cursivo/page.tsx"),
      "utf-8",
    );
    expect(pageSource).not.toContain("strictly");
    expect(pageSource).not.toContain("𝒽𝓟𝓁𝒶");
    expect(pageSource).not.toContain("\\u{1D4BD}\\u{1D4DF}\\u{1D4C1}\\u{1D4B6}");
  });
});
