import React from 'react';
import {
  DICTIONARY_ENTRIES,
  getDictionaryAnchorId,
  getDictionaryLetter,
} from '../data/dictionaryData';
import { FontScale } from './PoemSection';

interface DictionarySectionProps {
  fontScale: FontScale;
}

export const DictionarySection: React.FC<DictionarySectionProps> = ({ fontScale }) => {
  const proseSize =
    fontScale === 'projector' ? 'text-[17px] leading-[1.68]' : 'text-[15px] leading-[1.62]';

  return (
    <section
      id="dictionar"
      className="py-10 sm:py-14 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div className={`${fontScale === 'projector' ? 'max-w-none' : 'max-w-7xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="pb-5 border-b border-stone-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            Dicționarul poemului
          </h2>
          <p className={`mt-2.5 text-justify text-stone-700 dark:text-slate-300 max-w-4xl ${proseSize}`}>
            Glosar alfabetic cu explicațiile termenilor din poem, dispuși succesiv pe verticală în coloane.
          </p>
        </div>

        <div className="mt-7 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-8 shadow-sm">
          <div className="columns-1 md:columns-2 xl:columns-3 gap-x-8">
            {DICTIONARY_ENTRIES.map((entry, idx) => {
              const firstLetter = getDictionaryLetter(entry.term);
              const prevLetter =
                idx > 0 ? getDictionaryLetter(DICTIONARY_ENTRIES[idx - 1].term) : null;
              const showLetterHeading = firstLetter !== prevLetter;

              return (
                <article
                  key={entry.term}
                  id={getDictionaryAnchorId(entry.term)}
                  className="break-inside-avoid mb-4 pb-3 border-b border-stone-200/90 dark:border-slate-800"
                >
                  {showLetterHeading && (
                    <div className="mb-1.5 text-lg font-display font-bold text-red-700 dark:text-rose-400 tracking-wide">
                      {firstLetter}
                    </div>
                  )}
                  <h3
                    className={`font-bold text-stone-950 dark:text-amber-100 mb-1 ${
                      fontScale === 'projector' ? 'text-[18px]' : 'text-[15px]'
                    }`}
                  >
                    {entry.term}
                  </h3>
                  <p className={`text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                    {entry.definition}
                  </p>
                  {entry.source && (
                    <p className="mt-1 text-xs text-stone-500 dark:text-slate-400 italic">
                      {entry.source}
                    </p>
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
