import React from 'react';

function normalizeNoDiacritics(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

const TOKEN_VARIANTS: Record<string, string[]> = {
  sara: ['sara'],
  imple: ['imple'],
  dura: ['dureaza'],
  furisa: ['furiseaza'],
  amor: ['amorul'],
  bolta: ['bolti'],
  genune: ['genuni'],
  marmoreu: ['marmoreele', 'marmoree'],
  mesean: ['mesenilor', 'meseni'],
  patima: ['patimi'],
  prigonire: ['prigoniri'],
  stepa: ['stepe'],
  straveziu: ['stravezii'],
  vecinicie: ['vecinicia', 'veciniciei', 'vecinici'],
  vesnicie: ['vesnicia', 'vesniciei'],
  ataraxie: ['ataraxiei', 'ataraxica', 'ataraxic'],
  cosmogonic: ['cosmogonice', 'cosmogonie'],
  exegeza: ['exegezei', 'exegezele', 'exegeze'],
  letargie: ['letargic', 'letargica', 'letargiei'],
  metamorfoza: ['metamorfozele', 'metamorfoze', 'metamorfozei'],
};

export function extractDictionarySearchTokens(rawTerm: string): string[] {
  const parts = rawTerm
    .split(/[\/()]+/)
    .map((p) => p.replace(/^a\s+/i, '').trim())
    .filter((p) => p.length >= 3 && !['de', 'din', 'se'].includes(normalizeNoDiacritics(p)));

  const unique: string[] = [];
  const pushUnique = (val: string) => {
    if (val && !unique.some((u) => normalizeNoDiacritics(u) === normalizeNoDiacritics(val))) {
      unique.push(val);
    }
  };

  for (const part of parts) {
    pushUnique(part);
    const base = normalizeNoDiacritics(part);
    if (TOKEN_VARIANTS[base]) {
      TOKEN_VARIANTS[base].forEach(pushUnique);
    }
    // Generic stem prefix fallback for long Romanian nouns/adjectives ending in a/e/i/u
    if (base.length >= 6 && /[aeiu]$/.test(base)) {
      pushUnique(base.slice(0, -1));
    }
  }
  return unique.sort((a, b) => b.length - a.length);
}

/**
 * Highlights matching words/phrases diacritic-insensitively using safe React nodes.
 */
export function renderHighlightedText(
  text: string,
  term?: string | null
): React.ReactNode {
  if (!term) return text;
  const tokens = extractDictionarySearchTokens(term);
  if (tokens.length === 0) return text;

  const normText = normalizeNoDiacritics(text);
  const ranges: { start: number; end: number }[] = [];

  for (const token of tokens) {
    const normToken = normalizeNoDiacritics(token);
    if (!normToken) continue;
    let searchFrom = 0;
    while (searchFrom < normText.length) {
      const idx = normText.indexOf(normToken, searchFrom);
      if (idx === -1) break;
      ranges.push({ start: idx, end: idx + normToken.length });
      searchFrom = idx + normToken.length;
    }
  }

  if (ranges.length === 0) return text;

  // Map normalized character offsets back to original UTF-16 string indices cleanly
  const normToOrig: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const normChar = text[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (let k = 0; k < normChar.length; k++) {
      normToOrig.push(i);
    }
  }
  normToOrig.push(text.length);

  ranges.sort((a, b) => a.start - b.start);
  const merged: { start: number; end: number }[] = [];
  for (const r of ranges) {
    const origStart = normToOrig[r.start] ?? 0;
    const origEnd = normToOrig[r.end] ?? text.length;
    const last = merged[merged.length - 1];
    if (last && origStart <= last.end) {
      last.end = Math.max(last.end, origEnd);
    } else {
      merged.push({ start: origStart, end: origEnd });
    }
  }

  const output: React.ReactNode[] = [];
  let cursor = 0;
  merged.forEach((m, idx) => {
    if (m.start > cursor) {
      output.push(text.slice(cursor, m.start));
    }
    output.push(
      <mark
        key={`hl-${idx}-${m.start}`}
        className="bg-amber-300/80 dark:bg-amber-500/40 text-stone-950 dark:text-amber-50 px-0.5 rounded-[2px] font-semibold"
      >
        {text.slice(m.start, m.end)}
      </mark>
    );
    cursor = m.end;
  });
  if (cursor < text.length) {
    output.push(text.slice(cursor));
  }
  return <>{output}</>;
}
