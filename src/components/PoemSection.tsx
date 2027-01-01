import React from 'react';
import { Headphones } from 'lucide-react';
import { POEM_HEADER, STANZAS, Stanza } from '../data/poemText';
import { renderHighlightedText } from '../utils/highlightMatch';
import {
  ARCHIVAL_PLATES,
  ArchivalImage,
  LakeRipplesWindowSvg,
  LindenBranchSvg,
  MoonAndStarSvg,
} from './RomanticMotifs';

export type FontScale = 'normal' | 'projector';

interface PoemSectionProps {
  fontScale: FontScale;
  activeTablouFilter: number | 'all';
  onSelectTablouFilter: (tablou: number | 'all') => void;
  onOpenRecitation: () => void;
  highlightedStanzaNumber?: number | null;
  highlightedTerm?: string | null;
}

const TABLOU_FILTERS: { value: number | 'all'; label: string }[] = [
  { value: 'all', label: 'Toate (1–98)' },
  { value: 1, label: 'Tabloul I (1–7)' },
  { value: 2, label: 'Tabloul II (8–43)' },
  { value: 3, label: 'Tabloul III (44–64)' },
  { value: 4, label: 'Tabloul IV (65–85)' },
  { value: 5, label: 'Tabloul V (86–98)' },
];

export const PoemSection: React.FC<PoemSectionProps> = ({
  fontScale,
  activeTablouFilter,
  onSelectTablouFilter,
  onOpenRecitation,
  highlightedStanzaNumber = null,
  highlightedTerm = null,
}) => {
  const stanzaTextClass =
    fontScale === 'projector' ? 'text-[17px] leading-[1.42]' : 'text-[15px] leading-[1.38]';

  const visibleStanzas =
    activeTablouFilter === 'all'
      ? STANZAS
      : STANZAS.filter((s) => s.tablou === activeTablouFilter);

  const handleFilterClick = (val: number | 'all') => {
    onSelectTablouFilter(val);
    requestAnimationFrame(() => {
      document.getElementById('poem-sheet')?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const renderStanza = (stanza: Stanza) => {
    const isHighlighted = highlightedStanzaNumber === stanza.number;
    return (
      <article
        key={stanza.number}
        id={`strofa-${stanza.number}`}
        className={`break-inside-avoid mb-4 scroll-mt-24 ${
          isHighlighted
            ? 'p-2 -mx-2 border-l-4 border-l-amber-700 dark:border-l-amber-400 bg-amber-100/75 dark:bg-amber-900/35 ring-1 ring-amber-700/60 dark:ring-amber-400/60'
            : ''
        }`}
      >
        <div
          className={`text-stone-900 dark:text-slate-100 ${stanzaTextClass} ${
            stanza.isBold ? 'font-bold text-stone-950 dark:text-amber-200' : 'font-normal'
          }`}
        >
          {stanza.lines.map((line, idx) => (
            <p key={idx} className="m-0">
              {idx === 0 && (
                <span className="font-bold tabular-nums text-red-700 dark:text-rose-400 mr-1.5">
                  {stanza.number}.
                </span>
              )}
              {isHighlighted && highlightedTerm ? renderHighlightedText(line, highlightedTerm) : line}
            </p>
          ))}
        </div>

        {stanza.separatorAfter?.isMidSectionDivider && (
          <div
            role="separator"
            aria-label="Delimitare întâlniri"
            className="mt-4 mb-1 mx-auto w-[82%] border-t border-dotted border-red-700/85 dark:border-rose-400/85"
          />
        )}

        {stanza.separatorAfter?.label && (
          <div
            role="separator"
            aria-label={`Sfârșitul secvenței ${stanza.separatorAfter.label}`}
            className="mt-3 mb-1 flex items-center justify-end gap-2.5"
          >
            <span className="h-[2.5px] w-20 rounded-full bg-red-700 dark:bg-rose-400" />
            <span className="font-display text-xl leading-none font-bold text-red-700 dark:text-rose-400 select-none">
              {stanza.separatorAfter.label}
            </span>
          </div>
        )}
      </article>
    );
  };

  return (
    <section
      id="poem-text"
      className="py-8 sm:py-12 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div className={`${fontScale === 'projector' ? 'max-w-none' : 'max-w-[1440px]'} mx-auto px-2 sm:px-6 lg:px-8`}>
        {/* Section Toolbar */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-stone-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            TEXTUL definitiv
          </h2>

          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={onOpenRecitation}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headphones className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
              <span>Audio</span>
            </button>
          </div>
        </div>

        {/* Tablou Quick Filter Buttons — 2 Equal Compact Columns */}
        <div
          className="mb-6 grid grid-cols-2 gap-1.5 max-w-md mx-auto"
          role="group"
          aria-label="Filtrare după tablou"
        >
          {TABLOU_FILTERS.map((f) => {
            const active = activeTablouFilter === f.value;
            return (
              <button
                key={String(f.value)}
                type="button"
                onClick={() => handleFilterClick(f.value)}
                className={`inline-flex items-center justify-center w-full px-2.5 py-1.5 text-[12px] leading-tight font-semibold border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                  active
                    ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                    : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Main Sheet + Marginal Motifs */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Marginal Column (xl+) */}
          <aside className="hidden xl:flex xl:col-span-1 flex-col items-center gap-14 pt-20 text-stone-500 dark:text-amber-300/60 select-none">
            <MoonAndStarSvg className="w-12 h-12 mx-auto" />
            <LakeRipplesWindowSvg className="w-16 h-16 mx-auto" />
            <LindenBranchSvg className="w-16 h-16 mx-auto" />
          </aside>

          {/* Center Archival Sheet — Each closing stanza carries its red separator + Roman numeral */}
          <div id="poem-sheet" className="xl:col-span-10 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-8 shadow-sm scroll-mt-20">
            <div className="text-center pb-4 mb-6 border-b border-stone-200 dark:border-slate-700/80">
              <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-amber-50">
                {POEM_HEADER.title}
              </h3>
              <p className="text-[15px] font-semibold text-stone-800 dark:text-slate-300 mt-0.5">
                {POEM_HEADER.subtitle}
              </p>
            </div>

            <div
              className={`${
                activeTablouFilter === 'all'
                  ? 'columns-1 md:columns-2 xl:columns-4'
                  : 'columns-1 md:columns-2 xl:columns-3'
              } gap-x-8`}
            >
              {visibleStanzas.map(renderStanza)}
            </div>
          </div>

          {/* Right Marginal Column (xl+) */}
          <aside className="hidden xl:flex xl:col-span-1 flex-col items-center gap-10 pt-16 select-none">
            <div className="w-full border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <ArchivalImage
                  src={ARCHIVAL_PLATES.nocturnalLake.src}
                  alt={ARCHIVAL_PLATES.nocturnalLake.title}
                  fallbackTitle="Lacul și teii"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-full border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <ArchivalImage
                  src={ARCHIVAL_PLATES.manuscript.src}
                  alt={ARCHIVAL_PLATES.manuscript.title}
                  fallbackTitle="Manuscris „Luceafărul”"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
