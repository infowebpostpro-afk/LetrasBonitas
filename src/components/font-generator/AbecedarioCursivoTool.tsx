"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  cursiveStyles,
  getCursiveStylesByCategory,
  searchCursiveStyles,
} from "@/lib/unicode/cursiveStyles";
import {
  CURSIVE_CATEGORIES,
  CURSIVE_TOOL_CONFIG,
} from "@/lib/unicode/cursiveTypes";
import type { CursiveCategoryId, CursiveStyle } from "@/lib/unicode/cursiveTypes";
import { truncateGraphemes } from "@/lib/unicode";
import { FontGenerator } from "./FontGenerator";
import { SpanishAlphabetTool } from "./SpanishAlphabetTool";

/* ─── Core styles available in the alphabet style selector ─── */

const ALPHABET_STYLE_IDS = [
  "cursive-mathematical-script",
  "cursive-bold-script",
  "cursive-light-script",
  "cursive-bold-light-script",
  "cursive-elegant-script",
  "cursive-calligraphy",
  "cursive-handwritten",
  "cursive-signature-style",
] as const;

function getAlphabetStyles(): CursiveStyle[] {
  return ALPHABET_STYLE_IDS
    .map((id) => cursiveStyles.find((s) => s.id === id))
    .filter((s): s is CursiveStyle => s !== undefined);
}

const MAX_CHARS = CURSIVE_TOOL_CONFIG.maxCharacters;
const DEFAULT_TEXT = "Letras Bonitas";

export function triggerAlphabetPrint() {
  if (typeof window !== "undefined" && typeof window.print === "function") {
    window.print();
  }
}

export function PrintAlphabetButton({ label = "Imprimir abecedario" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={triggerAlphabetPrint}
      className="btn btn--outline"
      style={{ fontWeight: 700 }}
    >
      🖨️ {label}
    </button>
  );
}

export function AbecedarioCursivoTool() {
  const alphabetStyles = useMemo(getAlphabetStyles, []);
  const [selectedStyleId, setSelectedStyleId] = useState<string>(ALPHABET_STYLE_IDS[0]);
  const [text, setText] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((msg: string) => setToast(msg), []);

  const handleTextChange = useCallback(
    (next: string) => setText(truncateGraphemes(next, MAX_CHARS)),
    [],
  );

  return (
    <div className="abecedario-tool">
      {/* ───── 1. Interactive Spanish Alphabet (Primary Tool) ───── */}
      <SpanishAlphabetTool
        styles={alphabetStyles}
        selectedStyleId={selectedStyleId}
        onSelectStyle={setSelectedStyleId}
        onPrint={triggerAlphabetPrint}
        toast={showToast}
      />

      {/* ───── 2. Complete Text Generator (Secondary Tool) ───── */}
      <section aria-labelledby="style-explorer-heading" className="no-print" style={{ marginTop: "2.5rem" }}>
        <h2 id="style-explorer-heading" className="section-heading section-heading--lg">
          Convierte nombres y palabras en letras cursivas
        </h2>
        <p className="section-subheading">
          ¿Quieres escribir una palabra completa en lugar de copiar las letras una por una? Escribe tu texto en el conversor, compara los estilos disponibles y copia el resultado que prefieras.{" "}
          <span className="text-xs font-semibold text-slate-500">
            ({cursiveStyles.length} estilos disponibles)
          </span>
        </p>
        <FontGenerator
          value={text}
          onChange={handleTextChange}
          styles={cursiveStyles}
          categories={CURSIVE_CATEGORIES}
          favoritesStorageKey={CURSIVE_TOOL_CONFIG.favoritesStorageKey}
          recentCopiedStorageKey={CURSIVE_TOOL_CONFIG.recentCopiedStorageKey}
          defaultCategory="popular"
          defaultExample={DEFAULT_TEXT}
          searchPlaceholder="Buscar estilo cursivo..."
          filterStyles={(styles, category, favorites) =>
            getCursiveStylesByCategory(
              styles as CursiveStyle[],
              category as CursiveCategoryId,
              favorites,
            )
          }
          searchStyles={(styles, query) =>
            searchCursiveStyles(styles as CursiveStyle[], query)
          }
        />
      </section>

      {/* ───── Toast ───── */}
      <div
        className={`toast${toast ? " is-visible" : ""} no-print`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </div>
  );
}
