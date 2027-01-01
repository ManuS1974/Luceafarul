import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STRUCTURE_INTRO, TABLOURI_STRUCTURE } from '../data/structureData';
import { renderHighlightedText } from '../utils/highlightMatch';
import {
  AngelAndDemonEmblemSvg,
  ARCHIVAL_PLATES,
  ArchivalImage,
  CosmicOrbitSvg,
  LakeRipplesWindowSvg,
  LindenBranchSvg,
  MoonAndStarSvg,
} from './RomanticMotifs';
import { FontScale } from './PoemSection';

interface StructureSectionProps {
  fontScale: FontScale;
  selectedTablou: number | 'all';
  onSelectTablou: (val: number | 'all') => void;
  onJumpToPoemTablou: (tablouId: number) => void;
  highlightedAnchorId?: string | null;
  highlightedTerm?: string | null;
}

const HIGHLIGHT_CARD_CLASS =
  'border-l-4 border-l-amber-700 dark:border-l-amber-400 bg-amber-100/75 dark:bg-amber-900/35 ring-1 ring-amber-700/60 dark:ring-amber-400/60';

export const StructureSection: React.FC<StructureSectionProps> = ({
  fontScale,
  selectedTablou,
  onSelectTablou,
  onJumpToPoemTablou,
  highlightedAnchorId = null,
  highlightedTerm = null,
}) => {
  const bodySize = fontScale === 'projector' ? 'text-[17px]' : 'text-[15px]';

  const visibleTablouri =
    selectedTablou === 'all'
      ? TABLOURI_STRUCTURE
      : TABLOURI_STRUCTURE.filter((t) => t.id === selectedTablou);

  const handleSelectTablouClick = (val: number | 'all') => {
    onSelectTablou(val);
    requestAnimationFrame(() => {
      document
        .getElementById('structura-continut')
        ?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const getTablouPlate = (id: number) => {
    switch (id) {
      case 1:
        return ARCHIVAL_PLATES.tablou1;
      case 2:
        return ARCHIVAL_PLATES.tablou2;
      case 3:
        return ARCHIVAL_PLATES.tablou3;
      case 4:
        return ARCHIVAL_PLATES.tablou4;
      case 5:
      default:
        return ARCHIVAL_PLATES.nocturnalLake;
    }
  };

  const renderTablouMotif = (id: number) => {
    switch (id) {
      case 1:
        return (
          <LakeRipplesWindowSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />
        );
      case 2:
        return (
          <AngelAndDemonEmblemSvg className="w-24 h-16 text-amber-900/75 dark:text-amber-300/75" />
        );
      case 3:
        return <LindenBranchSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      case 4:
        return <CosmicOrbitSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      case 5:
        return <MoonAndStarSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      default:
        return null;
    }
  };

  const isIntroHighlighted = highlightedAnchorId === 'struct-intro';

  return (
    <section
      id="structura"
      className="py-10 sm:py-14 border-b border-stone-200 dark:border-slate-800 bg-[#F4EFE4] dark:bg-[#0E1525]"
    >
      <div
        className={`${
          fontScale === 'projector' ? 'max-w-none' : 'max-w-7xl'
        } mx-auto px-2 sm:px-6 lg:px-8`}
      >
        <div
          id="struct-intro"
          className={`max-w-4xl scroll-mt-24 ${
            isIntroHighlighted ? `p-4 ${HIGHLIGHT_CARD_CLASS}` : ''
          }`}
        >
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            Structura poemului „Luceafărul”
          </h2>
          <p
            className={`mt-3 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${bodySize}`}
          >
            {renderHighlightedText(
              STRUCTURE_INTRO.formalSummary,
              isIntroHighlighted ? highlightedTerm : null
            )}
          </p>
          <p
            className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-700 dark:text-slate-300 ${bodySize}`}
          >
            {renderHighlightedText(
              STRUCTURE_INTRO.compositionProse,
              isIntroHighlighted ? highlightedTerm : null
            )}
          </p>
        </div>

        {/* Interactive Tablou Navigation Buttons — 2 Equal Compact Columns */}
        <div
          className="mt-7 grid grid-cols-2 gap-1.5 max-w-md mx-auto"
          role="tablist"
          aria-label="Selectează tabloul"
        >
          {TABLOURI_STRUCTURE.map((t) => {
            const active = selectedTablou === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTablouClick(t.id)}
                className={`inline-flex items-center justify-center w-full px-2.5 py-1.5 text-[12px] leading-tight font-semibold border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                  active
                    ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                    : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
                }`}
              >
                Tabloul {t.roman} ({t.stanzaRange.replace('Strofele ', '')})
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={selectedTablou === 'all'}
            onClick={() => handleSelectTablouClick('all')}
            className={`inline-flex items-center justify-center w-full px-2.5 py-1.5 text-[12px] leading-tight font-semibold border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
              selectedTablou === 'all'
                ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            Toate cele 5 tablouri
          </button>
        </div>

        {/* Tablou Explanation Content */}
        <div id="structura-continut" className="mt-7 space-y-6 scroll-mt-20">
          {/* Synoptic I–V overview bar when viewing all 5 */}
          {selectedTablou === 'all' && (
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-3.5 shadow-sm">
              {TABLOURI_STRUCTURE.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(`struct-tablou-${t.id}`)
                      ?.scrollIntoView({ behavior: 'auto', block: 'start' })
                  }
                  className="text-left p-2.5 border border-stone-200 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900/60 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-bold text-red-700 dark:text-rose-400">
                      {t.roman}
                    </span>
                    <span className="text-[11px] font-mono-tabular text-stone-500 dark:text-slate-400">
                      {t.stanzaRange.replace(/^Strofele\s+/i, '')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-stone-900 dark:text-amber-100 leading-snug">
                    {t.title}
                  </p>
                </button>
              ))}
            </div>
          )}

          {visibleTablouri.map((tablou) => {
            const cardId = `struct-tablou-${tablou.id}`;
            const isCardHighlighted = highlightedAnchorId === cardId;
            const rangeDigits = tablou.stanzaRange.replace(/^Strofele\s+/i, '');

            return (
              <article
                key={tablou.id}
                id={cardId}
                className={`scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm ${
                  isCardHighlighted ? HIGHLIGHT_CARD_CLASS : ''
                }`}
              >
                <div className="lg:col-span-9 space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-stone-200 dark:border-slate-800">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-stone-500 dark:text-slate-400">
                        <span className="tabular-nums font-medium">{rangeDigits}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{tablou.stanzaCount}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tablou.plan}</span>
                      </div>
                      <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                        {selectedTablou === 'all'
                          ? `${tablou.roman}. ${tablou.title}`
                          : `Tabloul ${tablou.roman}: ${tablou.title}`}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToPoemTablou(tablou.id)}
                      aria-label={`Deschide ${tablou.stanzaRange} în poem`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 text-stone-800 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{selectedTablou === 'all' ? rangeDigits : 'Versuri'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>

                  <div>
                    <ul
                      className={`space-y-2 list-disc pl-5 text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${bodySize}`}
                    >
                      {tablou.synthesisPoints.map((pt, idx) => {
                        const synthId = `struct-t${tablou.id}-synth-${idx}`;
                        const isSynthHl = highlightedAnchorId === synthId;
                        return (
                          <li
                            key={idx}
                            id={synthId}
                            className={`scroll-mt-24 ${
                              isSynthHl ? `p-2 -ml-2 ${HIGHLIGHT_CARD_CLASS}` : ''
                            }`}
                          >
                            {renderHighlightedText(pt, isSynthHl ? highlightedTerm : null)}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-stone-200/80 dark:border-slate-800 space-y-0">
                    {tablou.detailedParagraphs.map((para, idx) => {
                      const paraId = `struct-t${tablou.id}-para-${idx}`;
                      const isParaHl = highlightedAnchorId === paraId;
                      return (
                        <p
                          key={idx}
                          id={paraId}
                          className={`scroll-mt-24 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${bodySize} ${
                            isParaHl ? `p-2 -mx-2 ${HIGHLIGHT_CARD_CLASS}` : ''
                          }`}
                        >
                          {renderHighlightedText(para, isParaHl ? highlightedTerm : null)}
                        </p>
                      );
                    })}
                  </div>
                </div>

                <aside className="lg:col-span-3 flex flex-col justify-between gap-6 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6">
                  <div className="flex flex-col items-center justify-center p-5 bg-[#FAF7F0] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-800">
                    {renderTablouMotif(tablou.id)}
                  </div>

                  <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-2">
                    <div className="aspect-[16/9] overflow-hidden">
                      <ArchivalImage
                        src={getTablouPlate(tablou.id).src}
                        alt={getTablouPlate(tablou.id).title}
                        fallbackTitle={tablou.roman}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </aside>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
