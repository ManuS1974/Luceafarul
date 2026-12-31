import React, { useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { STANZAS } from '../data/poemText';
import { TABLOURI_STRUCTURE } from '../data/structureData';
import { DICTIONARY_ENTRIES, getDictionaryAnchorId } from '../data/dictionaryData';
import {
  ANALYSIS_TOPICS,
  ARGUMENTE_ROMANTISM,
  FIGURI_DE_STIL,
  GENEZA_DATA,
  INCHEIERE_DATA,
  LIRISMUL_DATA,
  MOTIVE_LITERARE,
  OPINII_CRITICE_DATA,
  OPOZITIE_SIMETRIE_DATA,
  ROMANTISM_TEORIE,
  TEMA_DATA,
  TITLUL_DATA,
  TRADUCERI_DATA,
} from '../data/analysisData';

interface SearchBarHomeProps {
  onOpenStanza: (stanzaNumber: number) => void;
  onOpenStructureTablou: (tablouId: number) => void;
  onOpenAnalysisTopic: (topicId: string) => void;
  onOpenDictionaryTerm: (anchorId: string) => void;
  compact?: boolean;
}

interface SearchResult {
  key: string;
  category: 'Poem' | 'Structură' | 'Analiză' | 'Dicționar';
  title: string;
  snippet: string;
  onSelect: () => void;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

const TOPIC_SEARCH_CORPUS: Record<string, string> = {
  introducere:
    'Mihai Eminescu epoca marilor clasici junimea 1883 Viena Iasi Bucuresti Titu Maiorescu Poesii',
  'geneza-variante': JSON.stringify(GENEZA_DATA),
  'curent-teorie': JSON.stringify(ROMANTISM_TEORIE),
  'argumente-romantism': JSON.stringify(ARGUMENTE_ROMANTISM),
  'tema-idei': JSON.stringify(TEMA_DATA),
  titlul: JSON.stringify(TITLUL_DATA),
  lirismul: JSON.stringify(LIRISMUL_DATA),
  'opozitie-simetrie': JSON.stringify(OPOZITIE_SIMETRIE_DATA),
  'figuri-stil': JSON.stringify(FIGURI_DE_STIL),
  'motive-literare': JSON.stringify(MOTIVE_LITERARE),
  'incheiere-viziune': JSON.stringify(INCHEIERE_DATA),
  traduceri: JSON.stringify(TRADUCERI_DATA),
  'opinii-critice': JSON.stringify(OPINII_CRITICE_DATA),
};

export const SearchBarHome: React.FC<SearchBarHomeProps> = ({
  onOpenStanza,
  onOpenStructureTablou,
  onOpenAnalysisTopic,
  onOpenDictionaryTerm,
  compact = false,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: SearchResult[] = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const normQuery = normalizeText(trimmed);
    const numericMatch = trimmed.match(/^(?:strofa\s*)?(\d{1,2})$/i);
    const isNumericOnly = Boolean(numericMatch);
    if (!isNumericOnly && normQuery.length < 2) return [];

    const collected: SearchResult[] = [];

    // 1. Search Stanzas (by number or verse text)
    if (numericMatch) {
      const targetNum = Number(numericMatch[1]);
      const exactStanza = STANZAS.find((s) => s.number === targetNum);
      if (exactStanza) {
        collected.push({
          key: `poem-${exactStanza.number}`,
          category: 'Poem',
          title: `Strofa ${exactStanza.number} (Tabloul ${exactStanza.tablou})`,
          snippet: exactStanza.lines.join(' / '),
          onSelect: () => onOpenStanza(exactStanza.number),
        });
      }
    } else {
      let poemMatches = 0;
      for (const s of STANZAS) {
        const joined = s.lines.join(' ');
        if (normalizeText(joined).includes(normQuery)) {
          collected.push({
            key: `poem-${s.number}`,
            category: 'Poem',
            title: `Strofa ${s.number}`,
            snippet: s.lines.join(' / '),
            onSelect: () => onOpenStanza(s.number),
          });
          poemMatches += 1;
        }
        if (poemMatches >= 5) break;
      }
    }

    // 2. Search Dictionary entries
    let dictMatches = 0;
    for (const entry of DICTIONARY_ENTRIES) {
      if (
        normalizeText(entry.term).includes(normQuery) ||
        normalizeText(entry.definition).includes(normQuery)
      ) {
        const anchorId = getDictionaryAnchorId(entry.term);
        collected.push({
          key: `dict-${anchorId}`,
          category: 'Dicționar',
          title: entry.term,
          snippet: entry.definition,
          onSelect: () => onOpenDictionaryTerm(anchorId),
        });
        dictMatches += 1;
      }
      if (dictMatches >= 4) break;
    }

    // 3. Search Structure Tablouri
    for (const t of TABLOURI_STRUCTURE) {
      const haystack = `${t.title} ${t.plan} ${t.stanzaRange} ${t.synthesisPoints.join(' ')} ${t.detailedParagraphs.join(' ')}`;
      if (normalizeText(haystack).includes(normQuery)) {
        collected.push({
          key: `struct-${t.id}`,
          category: 'Structură',
          title: `Tabloul ${t.roman}: ${t.title} (${t.stanzaRange})`,
          snippet: t.synthesisPoints[0] ?? t.plan,
          onSelect: () => onOpenStructureTablou(t.id),
        });
      }
    }

    // 4. Search Analysis Topics
    for (const topic of ANALYSIS_TOPICS) {
      const corpus = `${topic.shortTitle} ${topic.fullTitle} ${topic.subtitle} ${TOPIC_SEARCH_CORPUS[topic.id] ?? ''}`;
      if (normalizeText(corpus).includes(normQuery)) {
        collected.push({
          key: `analiza-${topic.id}`,
          category: 'Analiză',
          title: topic.fullTitle,
          snippet: topic.subtitle,
          onSelect: () => onOpenAnalysisTopic(topic.id),
        });
      }
    }

    return collected.slice(0, 14);
  }, [query, onOpenStanza, onOpenStructureTablou, onOpenAnalysisTopic, onOpenDictionaryTerm]);

  const trimmed = query.trim();
  const showDropdown = isOpen && (trimmed.length >= 2 || /^\d+$/.test(trimmed));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    if (results.length > 0 && isOpen) {
      const first = results[0];
      setQuery('');
      setIsOpen(false);
      first.onSelect();
      return;
    }
    setIsOpen(true);
  };

  return (
    <div className={`relative w-full ${compact ? 'max-w-md mx-auto' : 'max-w-xl mx-auto mt-6'} text-left`}>
      <form onSubmit={handleSubmit} className="relative flex items-center" role="search">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Caută"
          aria-label="Caută în poem, structură, analiză și dicționar"
          className={`w-full pl-3.5 ${trimmed ? 'pr-16' : 'pr-11'} ${
            compact ? 'py-1.5 text-sm' : 'py-2.5 text-[15px]'
          } bg-white dark:bg-slate-900 border border-stone-300 dark:border-slate-700 text-stone-900 dark:text-slate-100 placeholder:text-stone-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700 dark:focus:ring-amber-400 shadow-xs`}
        />
        {trimmed && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            aria-label="Șterge căutarea"
            className="absolute right-9 top-1/2 -translate-y-1/2 p-1 text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Caută"
          title="Caută"
          className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-stone-700 dark:text-amber-300 hover:text-amber-900 dark:hover:text-amber-200 cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>

      {showDropdown && (
        <>
          <div
            className="fixed inset-0 z-20"
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute left-0 right-0 mt-1.5 z-30 bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 shadow-xl max-h-80 overflow-y-auto divide-y divide-stone-200 dark:divide-slate-800">
            {results.length === 0 ? (
              <p className="p-3.5 text-sm text-stone-600 dark:text-slate-400">
                Nu s-au găsit rezultate pentru „{trimmed}”.
              </p>
            ) : (
              results.map((res) => (
                <button
                  key={res.key}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setIsOpen(false);
                    res.onSelect();
                  }}
                  className="w-full text-left p-3 hover:bg-[#FAF7F0] dark:hover:bg-slate-800/80 transition-colors cursor-pointer block"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[14px] font-semibold text-stone-950 dark:text-amber-100">
                      {res.title}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-900 dark:text-amber-400 shrink-0">
                      {res.category}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-stone-600 dark:text-slate-300 line-clamp-2 text-justify">
                    {res.snippet}
                  </p>
                </button>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};
