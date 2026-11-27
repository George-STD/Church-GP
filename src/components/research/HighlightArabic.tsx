import type { ReactNode } from "react";
import { normalizeArabic } from "@/data/research";

const ARABIC_DIACRITIC_CHAR = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;

function normalizeChar(ch: string): string {
  switch (ch) {
    case "أ":
    case "إ":
    case "آ":
    case "ٱ":
      return "ا";
    case "ى":
      return "ي";
    case "ة":
      return "ه";
    case "ؤ":
      return "و";
    case "ئ":
      return "ي";
    default:
      return ch.toLowerCase();
  }
}

/**
 * Highlights diacritic-insensitive Arabic search matches while preserving
 * the original tashkeel and orthography of the text.
 */
export function renderHighlightedArabic(text: string, normalizedQuery: string): ReactNode {
  if (!normalizedQuery || normalizedQuery.length < 2) {
    return text;
  }

  // Fast exit when paragraph doesn't match at all.
  if (!normalizeArabic(text).includes(normalizedQuery)) {
    return text;
  }

  const normChars: string[] = [];
  const origIndices: number[] = [];

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (!ch || ARABIC_DIACRITIC_CHAR.test(ch)) continue;
    normChars.push(normalizeChar(ch));
    origIndices.push(i);
  }

  const normStr = normChars.join("");
  const ranges: Array<[number, number]> = [];
  let cursor = 0;

  while (cursor <= normStr.length - normalizedQuery.length) {
    const found = normStr.indexOf(normalizedQuery, cursor);
    if (found === -1) break;

    const rawStart = origIndices[found];
    const lastMatchedOrig = origIndices[found + normalizedQuery.length - 1];
    if (rawStart === undefined || lastMatchedOrig === undefined) break;

    let rawEnd = lastMatchedOrig + 1;
    // Keep trailing diacritics attached to the final highlighted letter.
    while (rawEnd < text.length) {
      const nextCh = text[rawEnd];
      if (!nextCh || !ARABIC_DIACRITIC_CHAR.test(nextCh)) break;
      rawEnd += 1;
    }

    ranges.push([rawStart, rawEnd]);
    cursor = found + normalizedQuery.length;
  }

  if (ranges.length === 0) return text;

  const nodes: ReactNode[] = [];
  let lastEnd = 0;

  for (const [start, end] of ranges) {
    if (start > lastEnd) {
      nodes.push(text.slice(lastEnd, start));
    }
    nodes.push(
      <mark
        key={`${start}-${end}`}
        className="rounded-sm bg-gold/35 px-0.5 text-foreground ring-1 ring-gold/40 dark:bg-gold/30 dark:text-parchment"
      >
        {text.slice(start, end)}
      </mark>,
    );
    lastEnd = end;
  }

  if (lastEnd < text.length) {
    nodes.push(text.slice(lastEnd));
  }

  return nodes;
}
