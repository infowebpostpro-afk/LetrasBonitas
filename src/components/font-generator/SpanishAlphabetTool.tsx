"use client";

import React, { useCallback, useMemo, useState } from "react";
import { copyText } from "@/lib/clipboard";
import { CheckIcon } from "@/components/ui/Icons";
import type { CursiveStyle } from "@/lib/unicode/cursiveTypes";
import {
  SPANISH_ACCENTED_PAIRS,
  SPANISH_LOWERCASE,
  SPANISH_STYLE_LABELS,
  SPANISH_UPPERCASE,
  SPANISH_VOWELS_LOWER,
  SPANISH_VOWELS_UPPER,
  transformSpanishText,
} from "@/lib/unicode/spanishAlphabet";

export type CaseViewMode = "ambas" | "mayusculas" | "minusculas";

interface SpanishAlphabetToolProps {
  styles: CursiveStyle[];
  selectedStyleId: string;
  onSelectStyle: (id: string) => void;
  onPrint: () => void;
  toast: (msg: string) => void;
}

export function SpanishAlphabetTool({
  styles,
  selectedStyleId,
  onSelectStyle,
  onPrint,
  toast,
}: SpanishAlphabetToolProps) {
  const [caseMode, setCaseMode] = useState<CaseViewMode>("ambas");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyVowels, setOnlyVowels] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  const selectedStyle = useMemo(
    () => styles.find((s) => s.id === selectedStyleId) ?? styles[0],
    [styles, selectedStyleId],
  );

  const selectedStyleLabel = useMemo(() => {
    if (!selectedStyle) return "Cursiva clásica (script)";
    return SPANISH_STYLE_LABELS[selectedStyle.id] ?? selectedStyle.name;
  }, [selectedStyle]);

  const transformChar = useCallback(
    (ch: string) => {
      if (!selectedStyle) return ch;
      return transformSpanishText(ch, selectedStyle.id, selectedStyle.transform);
    },
    [selectedStyle],
  );

  const handleCopy = useCallback(
    async (key: string, value: string, isAction = false) => {
      try {
        const ok = await copyText(value);
        if (ok) {
          if (isAction) {
            setCopiedAction(key);
            window.setTimeout(() => setCopiedAction(null), 1600);
          } else {
            setCopiedKey(key);
            window.setTimeout(() => setCopiedKey(null), 1600);
          }
          toast("¡Copiado!");
        } else {
          toast("No se pudo copiar");
        }
      } catch {
        toast("No se pudo copiar");
      }
    },
    [toast],
  );

  // Full 27-letter alphabet pairs (always complete for copy actions & print)
  const allLetterPairs = useMemo(() => {
    return SPANISH_UPPERCASE.map((upper, idx) => {
      const lower = SPANISH_LOWERCASE[idx];
      return {
        upper,
        lower,
        styledUpper: transformChar(upper),
        styledLower: transformChar(lower),
      };
    });
  }, [transformChar]);

  // Filtered letter pairs for display
  const visiblePairs = useMemo(() => {
    let list = allLetterPairs;

    if (onlyVowels) {
      const vowelSet = new Set<string>(SPANISH_VOWELS_UPPER);
      list = list.filter((p) => vowelSet.has(p.upper));
    }

    const q = searchQuery.trim();
    if (q) {
      // Exact case-insensitive comparison preserving N vs Ñ distinction
      const qUpper = q.toLocaleUpperCase("es-ES");
      list = list.filter((p) => p.upper === qUpper || p.upper.includes(qUpper));
    }

    return list;
  }, [allLetterPairs, onlyVowels, searchQuery]);

  // Bulk copy strings (always use complete alphabet regardless of search)
  const allUpperString = useMemo(
    () => allLetterPairs.map((p) => p.styledUpper).join(" "),
    [allLetterPairs],
  );
  const allLowerString = useMemo(
    () => allLetterPairs.map((p) => p.styledLower).join(" "),
    [allLetterPairs],
  );
  const fullAlphabetString = useMemo(
    () => `${allUpperString}\n${allLowerString}`,
    [allUpperString, allLowerString],
  );

  const vowelsString = useMemo(() => {
    const upperVowels = SPANISH_VOWELS_UPPER.map((v) => transformChar(v)).join(" ");
    const lowerVowels = SPANISH_VOWELS_LOWER.map((v) => transformChar(v)).join(" ");
    if (caseMode === "mayusculas") return upperVowels;
    if (caseMode === "minusculas") return lowerVowels;
    return `${upperVowels}\n${lowerVowels}`;
  }, [caseMode, transformChar]);

  // Accented Spanish characters
  const accentedItems = useMemo(() => {
    return SPANISH_ACCENTED_PAIRS.map((pair) => ({
      ...pair,
      styledUpper: transformChar(pair.upper),
      styledLower: transformChar(pair.lower),
    }));
  }, [transformChar]);

  return (
    <section aria-labelledby="abc-style-label" className="spanish-alphabet-section">
      {/* Heading & Supporting Text */}
      <div className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <h2 id="abc-style-label" className="section-heading section-heading--lg m-0">
            Abecedario cursivo completo de la A a la Z
          </h2>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
            27 letras · Incluye Ñ · Mayúsculas y minúsculas
          </span>
        </div>
        <p className="section-subheading m-0">
          Selecciona un estilo para consultar las 27 letras del alfabeto español. Toca una mayúscula o una minúscula para copiarla directamente.
        </p>
      </div>

      {/* Controls Panel */}
      <div className="tool-panel mb-4 no-print">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          {/* Style selector */}
          <div>
            <label htmlFor="abc-style-select" className="block text-xs font-bold text-slate-700 mb-1">
              Estilo del abecedario
            </label>
            <select
              id="abc-style-select"
              className="text-generator-mini__select w-full"
              value={selectedStyleId}
              onChange={(e) => onSelectStyle(e.target.value)}
            >
              {styles.map((s) => (
                <option key={s.id} value={s.id}>
                  {SPANISH_STYLE_LABELS[s.id] ?? s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Search input */}
          <div>
            <label htmlFor="abc-letter-search" className="block text-xs font-bold text-slate-700 mb-1">
              Buscar una letra
            </label>
            <input
              id="abc-letter-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar una letra: A, M, Ñ..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Buscar una letra: A, M, Ñ..."
            />
          </div>

          {/* Case view controls */}
          <div>
            <span className="block text-xs font-bold text-slate-700 mb-1">Vista</span>
            <div className="flex gap-1.5 flex-wrap" role="group" aria-label="Modo de visualización">
              {(
                [
                  { id: "ambas", label: "Ambas" },
                  { id: "mayusculas", label: "Mayúsculas" },
                  { id: "minusculas", label: "Minúsculas" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={caseMode === opt.id}
                  onClick={() => setCaseMode(opt.id)}
                  className={`font-filters__chip${caseMode === opt.id ? " is-active" : ""}`}
                  style={{ fontSize: "0.78rem", padding: "0.35rem 0.7rem" }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Solo vocales toggle */}
          <div className="flex items-center md:justify-end">
            <button
              type="button"
              aria-pressed={onlyVowels}
              onClick={() => setOnlyVowels((v) => !v)}
              className={`font-filters__chip${onlyVowels ? " is-active" : ""}`}
              style={{ fontSize: "0.8rem", padding: "0.42rem 0.85rem" }}
            >
              Solo vocales
            </button>
          </div>
        </div>

        {/* Bulk Copy & Print Actions */}
        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-slate-200">
          <button
            type="button"
            onClick={() => handleCopy("all-upper", allUpperString, true)}
            className={`btn btn--outline btn--sm${copiedAction === "all-upper" ? " is-copied" : ""}`}
          >
            {copiedAction === "all-upper" ? (
              <>
                <CheckIcon size={14} /> ¡Copiado!
              </>
            ) : (
              "Copiar mayúsculas"
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy("all-lower", allLowerString, true)}
            className={`btn btn--outline btn--sm${copiedAction === "all-lower" ? " is-copied" : ""}`}
          >
            {copiedAction === "all-lower" ? (
              <>
                <CheckIcon size={14} /> ¡Copiado!
              </>
            ) : (
              "Copiar minúsculas"
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy("all-full", fullAlphabetString, true)}
            className={`btn btn--gradient btn--sm${copiedAction === "all-full" ? " btn--success" : ""}`}
          >
            {copiedAction === "all-full" ? (
              <>
                <CheckIcon size={14} /> ¡Copiado!
              </>
            ) : (
              "Copiar abecedario completo"
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy("vowels", vowelsString, true)}
            className={`btn btn--outline btn--sm${copiedAction === "vowels" ? " is-copied" : ""}`}
          >
            {copiedAction === "vowels" ? (
              <>
                <CheckIcon size={14} /> ¡Copiado!
              </>
            ) : (
              "Copiar vocales"
            )}
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="btn btn--ghost btn--sm ml-auto"
          >
            🖨️ Imprimir abecedario
          </button>
        </div>
      </div>

      {/* Interactive 27-Letter Grid */}
      {visiblePairs.length === 0 ? (
        <div className="tool-panel text-center py-8 no-print">
          <p className="text-sm text-slate-600 m-0">
            No encontramos esa letra en el abecedario español. Prueba con una letra de la A a la Z o Ñ.
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 no-print"
          role="list"
          aria-label="Letras del abecedario cursivo español"
        >
          {visiblePairs.map((pair) => {
            const upperKey = `upper-${pair.upper}`;
            const lowerKey = `lower-${pair.lower}`;
            const isUpperCopied = copiedKey === upperKey;
            const isLowerCopied = copiedKey === lowerKey;

            return (
              <div
                key={pair.upper}
                role="listitem"
                className="p-2.5 rounded-xl border border-slate-200 bg-white flex flex-col gap-2 shadow-xs"
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider px-1">
                  <span>
                    {caseMode === "ambas"
                      ? `${pair.upper} / ${pair.lower}`
                      : caseMode === "mayusculas"
                        ? pair.upper
                        : pair.lower}
                  </span>
                </div>

                <div className="flex gap-1.5">
                  {(caseMode === "ambas" || caseMode === "mayusculas") && (
                    <button
                      type="button"
                      onClick={() => handleCopy(upperKey, pair.styledUpper)}
                      aria-label={`Copiar ${pair.upper} mayúscula en cursiva: ${pair.styledUpper}`}
                      className={`flex-1 min-h-[56px] px-2 py-2 rounded-lg border transition-colors flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                        isUpperCopied
                          ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-slate-900"
                      }`}
                    >
                      <span className="text-2xl leading-none font-normal">{pair.styledUpper}</span>
                      <span className="text-[10px] font-semibold text-indigo-600">
                        {isUpperCopied ? "¡Copiado!" : "Mayús."}
                      </span>
                    </button>
                  )}

                  {(caseMode === "ambas" || caseMode === "minusculas") && (
                    <button
                      type="button"
                      onClick={() => handleCopy(lowerKey, pair.styledLower)}
                      aria-label={`Copiar ${pair.lower} minúscula en cursiva: ${pair.styledLower}`}
                      className={`flex-1 min-h-[56px] px-2 py-2 rounded-lg border transition-colors flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                        isLowerCopied
                          ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-slate-900"
                      }`}
                    >
                      <span className="text-2xl leading-none font-normal">{pair.styledLower}</span>
                      <span className="text-[10px] font-semibold text-indigo-600">
                        {isLowerCopied ? "¡Copiado!" : "Minús."}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Note about Ñ */}
      <p className="text-xs text-slate-600 mt-3 mb-0 no-print">
        La Ñ estilizada se forma añadiendo una virgulilla a la N cursiva. Su apariencia puede variar según la fuente o el dispositivo. Si no se muestra correctamente, utiliza la Ñ normal.
      </p>

      {/* ───── Spanish Accented Characters Section ───── */}
      <div className="tool-panel mt-6 no-print" aria-labelledby="spanish-accents-heading">
        <h3 id="spanish-accents-heading" className="text-base font-extrabold text-slate-900 mt-0 mb-2">
          Vocales con tilde y caracteres especiales
        </h3>
        <p className="text-sm text-slate-600 mt-0 mb-2">
          El español también utiliza vocales con tilde y la diéresis. Estos signos deben conservarse al transformar nombres y palabras para evitar cambios en su significado.
        </p>
        <p className="text-sm text-slate-600 mt-0 mb-3">
          Consulta y copia las versiones disponibles de Á, É, Í, Ó, Ú, Ü y sus formas minúsculas.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 mb-3">
          {accentedItems.map((item) => {
            const uKey = `acc-${item.upper}`;
            const lKey = `acc-${item.lower}`;
            return (
              <div
                key={item.upper}
                className="p-2 rounded-xl border border-slate-200 bg-slate-50 flex flex-col gap-1.5"
              >
                <div className="text-[11px] font-bold text-slate-500 text-center">
                  {item.upper} {item.lower}
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(uKey, item.styledUpper)}
                    aria-label={`Copiar ${item.upper} (${item.label}) en cursiva: ${item.styledUpper}`}
                    className={`flex-1 min-h-[44px] rounded-lg border text-lg flex items-center justify-center cursor-pointer transition-colors ${
                      copiedKey === uKey
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800 text-xs font-bold"
                        : "border-slate-200 bg-white hover:border-indigo-300 text-slate-900"
                    }`}
                  >
                    {copiedKey === uKey ? "¡Copiado!" : item.styledUpper}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(lKey, item.styledLower)}
                    aria-label={`Copiar ${item.lower} (${item.label}) en cursiva: ${item.styledLower}`}
                    className={`flex-1 min-h-[44px] rounded-lg border text-lg flex items-center justify-center cursor-pointer transition-colors ${
                      copiedKey === lKey
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800 text-xs font-bold"
                        : "border-slate-200 bg-white hover:border-indigo-300 text-slate-900"
                    }`}
                  >
                    {copiedKey === lKey ? "¡Copiado!" : item.styledLower}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-600 m-0">
          Algunas letras estilizadas se construyen combinando un carácter con un signo adicional. Por eso, la tilde o la diéresis puede aparecer ligeramente desplazada en determinadas aplicaciones. Si necesitas máxima compatibilidad, conserva las letras originales.
        </p>
      </div>

      {/* ───── Printable Reference Sheet (Hidden on screen, visible on print) ───── */}
      <div className="print-alphabet-sheet" aria-hidden="true">
        <div className="print-alphabet-sheet__header">
          <h2 className="print-alphabet-sheet__title">Abecedario cursivo</h2>
          <p className="print-alphabet-sheet__meta">
            Estilo: {selectedStyleLabel} · 27 letras del español · letrasbonits.com
          </p>
        </div>
        <div className="print-alphabet-sheet__grid">
          {allLetterPairs.map((pair) => (
            <div key={pair.upper} className="print-alphabet-sheet__cell">
              <div className="print-alphabet-sheet__label">
                {pair.upper} / {pair.lower}
              </div>
              <div className="print-alphabet-sheet__chars">
                <span>{pair.styledUpper}</span>
                <span>{pair.styledLower}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

