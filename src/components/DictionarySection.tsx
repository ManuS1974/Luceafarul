import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DICTIONARY_ENTRIES,
  getDictionaryAnchorId,
} from '../data/dictionaryData';
import { PassageTarget } from '../types/navigation';
import { FontScale } from './PoemSection';

interface DictionarySectionProps {
  fontScale: FontScale;
  onOpenPassage: (target: PassageTarget, anchorId: string, highlightTerm: string) => void;
}

export const DictionarySection: React.FC<DictionarySectionProps> = ({
  fontScale,
  onOpenPassage,
}) => {
  const proseSize =
    fontScale === 'projector' ? 'text-[17px] leading-[1.68]' : 'text-[15px] leading-[1.62]';

  const extractStanzaNumbers = (source?: string): number[] => {
    if (!source) return [];
    const matches = source.match(/\d+/g);
    return matches ? matches.map(Number) : [];
  };

  return (
    <section
      id="dictionar"
      className="py-10 sm:py-14 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div className={`${fontScale === 'projector' ? 'max-w-none' : 'max-w-7xl'} mx-auto px-2 sm:px-6 lg:px-8`}>
        <div className="pb-5 border-b border-stone-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            Dicționar
          </h2>
          <p className={`mt-2.5 text-justify text-stone-700 dark:text-slate-300 max-w-4xl ${proseSize}`}>
            Glosar alfabetic cu explicațiile termenilor; selectați orice cuvânt pentru a deschide pasajul în care apare.
          </p>
        </div>

        <div className="mt-7 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-8 shadow-sm">
          <div className="columns-1 md:columns-2 xl:columns-3 gap-x-8">
            {DICTIONARY_ENTRIES.map((entry) => {
              const anchorId = getDictionaryAnchorId(entry.term);
              const stanzaNums = extractStanzaNumbers(entry.source);

              return (
                <article
                  key={entry.term}
                  id={anchorId}
                  className="break-inside-avoid mb-4 pb-3 border-b border-stone-200/90 dark:border-slate-800 scroll-mt-24"
                >
                  <button
                    type="button"
                    onClick={() => onOpenPassage(entry.passageTarget, anchorId, entry.term)}
                    title="Deschide contextul"
                    className={`group inline-flex items-center gap-1.5 text-left font-bold text-amber-900 dark:text-amber-200 hover:text-stone-950 dark:hover:text-amber-100 hover:underline underline-offset-4 mb-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                      fontScale === 'projector' ? 'text-[18px]' : 'text-[15px]'
                    }`}
                  >
                    <span>{entry.term}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0 transition-opacity" />
                  </button>

                  <p className={`text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                    {entry.definition}
                  </p>

                  {stanzaNums.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 dark:text-slate-400 italic">
                      <span>str.</span>
                      {stanzaNums.map((num, idx) => (
                        <React.Fragment key={num}>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenPassage(
                                { section: 'poem', stanzaNumber: num, label: `str. ${num}` },
                                anchorId,
                                entry.term
                              )
                            }
                            className="font-semibold not-italic tabular-nums text-amber-900 dark:text-amber-300 hover:underline underline-offset-2 cursor-pointer"
                          >
                            {num}
                          </button>
                          {idx < stanzaNums.length - 1 && <span aria-hidden="true">,</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
