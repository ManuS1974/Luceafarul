import React, { useEffect, useMemo, useRef, useState } from 'react';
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
}) => {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isExpanded) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [isExpanded]);

  const results: SearchResult[] = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const normQuery = normalizeText(trimmed);
    const numericMatch = trimmed.match(/^(?:strofa\s*)?(\d{1,2})$/i);
    const isNumericOnly = Boolean(numericMatch);
    if (!isNumericOnly && normQuery.length < 2) return [];

    const collected: SearchResult[] = [];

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
  const hasQuery = trimmed.length >= 2 || /^\d+$/.test(trimmed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }
    if (results.length > 0) {
      const first = results[0];
      setQuery('');
      setIsExpanded(false);
      first.onSelect();
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-label="Caută în aplicație"
        aria-expanded={isExpanded}
        title="Caută"
        className={`p-2 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
          isExpanded
            ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
            : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-amber-300 hover:bg-stone-100 dark:hover:bg-slate-800'
        }`}
      >
        <Search className="w-4 h-4" />
      </button>

      {isExpanded && (
        <div className="fixed sm:absolute right-3 sm:right-0 top-14 sm:top-full sm:mt-2 w-[min(92vw,24rem)] z-50 bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 shadow-2xl p-2.5 text-left">
          <form onSubmit={handleSubmit} className="relative flex items-center" role="search">
            <Search className="w-4 h-4 text-stone-400 dark:text-slate-400 absolute left-2.5 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută strofă, cuvânt, idee..."
              aria-label="Caută în poem, structură, analiză și dicționar"
              className="w-full pl-8 pr-8 py-1.5 text-sm bg-[#FAF7F0] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 text-stone-900 dark:text-slate-100 placeholder:text-stone-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-700 dark:focus:ring-amber-400"
            />
            <button
              type="button"
              onClick={() => {
                if (trimmed) {
                  setQuery('');
                  inputRef.current?.focus();
                } else {
                  setIsExpanded(false);
                }
              }}
              aria-label={trimmed ? 'Șterge căutarea' : 'Închide căutarea'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-stone-500 hover:text-stone-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </form>

          {hasQuery && (
            <div className="mt-2 border-t border-stone-200 dark:border-slate-800 max-h-72 overflow-y-auto divide-y divide-stone-200 dark:divide-slate-800">
              {results.length === 0 ? (
                <p className="p-3 text-sm text-stone-600 dark:text-slate-400">
                  Nu s-au găsit rezultate pentru „{trimmed}”.
                </p>
              ) : (
                results.map((res) => (
                  <button
                    key={res.key}
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setIsExpanded(false);
                      res.onSelect();
                    }}
                    className="w-full text-left p-2.5 hover:bg-[#FAF7F0] dark:hover:bg-slate-800/80 transition-colors cursor-pointer block"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-stone-950 dark:text-amber-100">
                        {res.title}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-900 dark:text-amber-400 shrink-0">
                        {res.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-stone-600 dark:text-slate-300 line-clamp-2 text-justify">
                      {res.snippet}
                    </p>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

