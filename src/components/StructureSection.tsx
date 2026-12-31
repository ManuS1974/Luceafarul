import React from 'react';
import { STRUCTURE_INTRO, TABLOURI_STRUCTURE } from '../data/structureData';
import {
  AngelAndDemonEmblemSvg,
  ARCHIVAL_PLATES,
  ArchivalImage,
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
}

export const StructureSection: React.FC<StructureSectionProps> = ({
  fontScale,
  selectedTablou,
  onSelectTablou,
  onJumpToPoemTablou,
}) => {
  const setSelectedTablou = onSelectTablou;

  const bodySize = fontScale === 'projector' ? 'text-[17px]' : 'text-[15px]';

  const visibleTablouri =
    selectedTablou === 'all'
      ? TABLOURI_STRUCTURE
      : TABLOURI_STRUCTURE.filter((t) => t.id === selectedTablou);

  const renderTablouMotif = (id: number) => {
    switch (id) {
      case 1:
        return <LakeRipplesWindowSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      case 2:
        return <AngelAndDemonEmblemSvg className="w-24 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      case 3:
        return <LindenBranchSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      case 4:
        return <MoonAndStarSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      case 5:
        return <LindenBranchSvg className="w-16 h-16 text-amber-900/75 dark:text-amber-300/75" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="structura"
      className="py-10 sm:py-14 border-b border-stone-200 dark:border-slate-800 bg-[#F4EFE4] dark:bg-[#0E1525]"
    >
      <div className={`${fontScale === 'projector' ? 'max-w-none' : 'max-w-7xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            Structura poemului „Luceafărul”
          </h2>
          <p className={`mt-3 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${bodySize}`}>
            {STRUCTURE_INTRO.formalSummary}
          </p>
          <p className={`mt-2.5 leading-[1.65] text-justify text-stone-700 dark:text-slate-300 ${bodySize}`}>
            {STRUCTURE_INTRO.compositionProse}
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
                onClick={() => setSelectedTablou(t.id)}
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
            onClick={() => setSelectedTablou('all')}
            className={`inline-flex items-center justify-center w-full px-2.5 py-1.5 text-[12px] leading-tight font-semibold border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
              selectedTablou === 'all'
                ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
            }`}
          >
            Toate cele 5 tablouri
          </button>
        </div>

        {/* Tablou Explanation Cards */}
        <div className="mt-7 space-y-8">
          {visibleTablouri.map((tablou) => (
            <article
              key={tablou.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm"
            >
              <div className="lg:col-span-9 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-stone-200 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-stone-500 dark:text-slate-400">
                      <span className="tabular-nums font-medium">{tablou.stanzaRange}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tablou.stanzaCount} catrene</span>
                      <span aria-hidden="true">·</span>
                      <span>{tablou.plan}</span>
                    </div>
                    <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                      Tabloul {tablou.roman}: {tablou.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToPoemTablou(tablou.id)}
                    className="px-3.5 py-1.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 text-stone-800 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Vezi strofele în poem
                  </button>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-stone-600 dark:text-slate-400 mb-2">
                    Repere structurale esențiale
                  </h4>
                  <ul className={`space-y-2 list-disc pl-5 text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${bodySize}`}>
                    {tablou.synthesisPoints.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-200/80 dark:border-slate-800 space-y-3.5">
                  <h4 className="text-sm font-semibold text-stone-600 dark:text-slate-400">
                    Analiză critică detaliată a tabloului {tablou.roman}
                  </h4>
                  {tablou.detailedParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${bodySize}`}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-3 flex flex-col justify-between gap-6 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6">
                <div className="flex flex-col items-center justify-center p-5 bg-[#FAF7F0] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-800">
                  {renderTablouMotif(tablou.id)}
                </div>

                <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-2">
                  <div className="aspect-[16/9] overflow-hidden">
                    <ArchivalImage
                      src={ARCHIVAL_PLATES.nocturnalLake.src}
                      alt={ARCHIVAL_PLATES.nocturnalLake.title}
                      fallbackTitle="Decor nocturn"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </aside>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
