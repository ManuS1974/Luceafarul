import React, { useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { QUIZ_ITEMS, QuizItem, QuizOption } from '../data/quizData';
import { FontScale } from './PoemSection';

interface QuizSectionProps {
  fontScale: FontScale;
  quizSessionSeed: number;
  onRestartNewOrder: () => void;
}

interface ShuffledQuizItem {
  id: string;
  question: string;
  options: QuizOption[];
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ITEMS_PER_TEST = 18;
const VERSE_ITEMS_COUNT = 9; // 50% din test — întrebări de lectură atentă din versuri
const ANALYSIS_ITEMS_COUNT = 9; // 50% din test — structură, analiză și critică

let previousTestIds = new Set<string>();

function pickDistinctSample(pool: QuizItem[], count: number, excludeIds: Set<string>): QuizItem[] {
  const fresh = shuffleArray(pool.filter((item) => !excludeIds.has(item.id)));
  if (fresh.length >= count) {
    return fresh.slice(0, count);
  }
  const fallback = shuffleArray(pool.filter((item) => excludeIds.has(item.id)));
  return [...fresh, ...fallback].slice(0, count);
}

function generateQuizSession(): ShuffledQuizItem[] {
  const versePool = QUIZ_ITEMS.filter((item) => item.category === 'versuri');
  const analysisPool = QUIZ_ITEMS.filter((item) => item.category === 'analiza');

  const selectedVerses = pickDistinctSample(versePool, VERSE_ITEMS_COUNT, previousTestIds);
  const selectedAnalysis = pickDistinctSample(analysisPool, ANALYSIS_ITEMS_COUNT, previousTestIds);
  const combined = shuffleArray([...selectedVerses, ...selectedAnalysis]);

  previousTestIds = new Set(combined.map((item) => item.id));

  return combined.map((item) => ({
    id: item.id,
    question: item.question,
    options: shuffleArray<QuizOption>(item.options),
  }));
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  fontScale,
  quizSessionSeed,
  onRestartNewOrder,
}) => {
  // La fiecare deschidere, reîmprospătare sau generare test nou, extragem alți 18 itemi
  // (9 din versuri = 50% și 9 din analiză/structură = 50%) și amestecăm variantele A–E.
  const shuffledItems: ShuffledQuizItem[] = useMemo(() => {
    void quizSessionSeed;
    return generateQuizSession();
  }, [quizSessionSeed]);

  const [selections, setSelections] = useState<Record<string, string[]>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const textSize = fontScale === 'projector' ? 'text-[17px]' : 'text-[15px]';

  const handleToggleOption = (itemId: string, optionId: string) => {
    if (isSubmitted) return;
    setSelections((prev) => {
      const current = prev[itemId] ?? [];
      if (current.includes(optionId)) {
        return { ...prev, [itemId]: current.filter((id) => id !== optionId) };
      }
      // Maximum 2 answers can be checked per item (matching 1 or max 2 correct options)
      if (current.length >= 2) {
        return { ...prev, [itemId]: [current[1], optionId] };
      }
      return { ...prev, [itemId]: [...current, optionId] };
    });
  };

  const computeItemScore = (item: ShuffledQuizItem): number => {
    const selectedIds = selections[item.id] ?? [];
    if (selectedIds.length === 0) return 0;

    const correctIds = item.options.filter((o) => o.isCorrect).map((o) => o.id);
    const hasWrongSelected = selectedIds.some((id) => !correctIds.includes(id));

    if (hasWrongSelected) return 0;

    if (correctIds.length === 1) {
      return selectedIds.length === 1 && selectedIds[0] === correctIds[0] ? 5 : 0;
    }

    // correctIds.length === 2
    if (selectedIds.length === 2) return 5;
    if (selectedIds.length === 1) return 2.5;
    return 0;
  };

  const totalScore = useMemo(() => {
    if (!isSubmitted) return 0;
    return shuffledItems.reduce((sum, item) => sum + computeItemScore(item), 0);
  }, [isSubmitted, shuffledItems, selections]);

  const answeredCount = useMemo(
    () => shuffledItems.filter((it) => (selections[it.id]?.length ?? 0) > 0).length,
    [shuffledItems, selections]
  );

  const handleRestart = () => {
    setSelections({});
    setIsSubmitted(false);
    onRestartNewOrder();
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    const topEl = document.getElementById('quiz-result-banner');
    if (topEl) {
      topEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const optionLetters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <section
      id="test-grila"
      className="py-10 sm:py-14 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 border-b border-stone-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
              Verificarea cunoștințelor
            </h2>
            <p className={`mt-2 text-justify text-stone-700 dark:text-slate-300 leading-relaxed ${textSize}`}>
              Testul generează aleatoriu {ITEMS_PER_TEST} itemi diferiți la fiecare deschidere sau reîmprospătare (dintr-o bancă de {QUIZ_ITEMS.length} de itemi): 50% ({VERSE_ITEMS_COUNT} itemi) din versurile poemului — pentru testarea lecturii atente — și 50% ({ANALYSIS_ITEMS_COUNT} itemi) din structura și analiza operei. Fiecare item are câte 5 variante de răspuns, din care 1 sau maximum 2 sunt corecte (5 p / 2,5 p). Punctajul total se afișează la final.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-amber-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Test nou</span>
          </button>
        </div>

        {/* Result Banner (ONLY visible after clicking submit at the end) */}
        {isSubmitted && (
          <div
            id="quiz-result-banner"
            className="mt-6 p-6 bg-white dark:bg-[#11192B] border border-stone-300 dark:border-amber-500/60 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-slate-400">
                  Rezultatul final al evaluării
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-stone-950 dark:text-amber-100 mt-1 tabular-nums">
                  Punctaj obținut: {totalScore.toString().replace('.', ',')} / 90 p
                </p>
                <p className={`mt-1 text-stone-700 dark:text-slate-300 tabular-nums ${textSize}`}>
                  Cu 10 puncte din oficiu: <strong>{(totalScore + 10).toString().replace('.', ',')} / 100 p</strong> (Nota{' '}
                  <strong>{((totalScore + 10) / 10).toFixed(2).replace('.', ',')}</strong>)
                </p>
              </div>
              <button
                type="button"
                onClick={handleRestart}
                className="px-5 py-2.5 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Test nou
              </button>
            </div>
          </div>
        )}

        {/* 18 Randomized Items — ZERO section labels */}
        <div className="mt-8 space-y-6">
          {shuffledItems.map((item, idx) => {
            const selectedIds = selections[item.id] ?? [];
            const itemScore = isSubmitted ? computeItemScore(item) : null;

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className={`font-semibold text-stone-950 dark:text-amber-50 leading-relaxed text-justify ${textSize}`}>
                    <span className="font-mono-tabular mr-2 text-amber-900 dark:text-amber-400">
                      {idx + 1}.
                    </span>
                    {item.question}
                  </h3>

                  {isSubmitted && itemScore !== null && (
                    <span
                      className={`px-2.5 py-1 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 border ${
                        itemScore === 5
                          ? 'border-emerald-700/40 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                          : itemScore === 2.5
                          ? 'border-amber-700/40 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
                          : 'border-rose-700/40 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300'
                      }`}
                    >
                      {itemScore.toString().replace('.', ',')} / 5 p
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-2">
                  {item.options.map((opt, optIdx) => {
                    const checked = selectedIds.includes(opt.id);
                    const letter = optionLetters[optIdx];

                    let reviewStyle =
                      'border-stone-200 dark:border-slate-700 bg-[#FAF7F0]/60 dark:bg-slate-900/50 hover:bg-stone-100 dark:hover:bg-slate-800';
                    if (!isSubmitted && checked) {
                      reviewStyle =
                        'border-stone-900 dark:border-amber-400 bg-amber-100/60 dark:bg-amber-900/30';
                    } else if (isSubmitted) {
                      if (opt.isCorrect && checked) {
                        reviewStyle =
                          'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                      } else if (opt.isCorrect && !checked) {
                        reviewStyle =
                          'border-emerald-600/70 border-dashed bg-emerald-50/40 dark:bg-emerald-950/20';
                      } else if (!opt.isCorrect && checked) {
                        reviewStyle =
                          'border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                      } else {
                        reviewStyle = 'border-stone-200 dark:border-slate-800 opacity-75';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => handleToggleOption(item.id, opt.id)}
                        className={`w-full text-left p-3.5 border transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${reviewStyle}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-400 text-white dark:text-slate-950'
                              : 'border-stone-400 dark:border-slate-600 bg-white dark:bg-slate-950'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span className={`leading-relaxed text-justify text-stone-900 dark:text-slate-100 ${textSize}`}>
                          <strong className="mr-1.5 font-semibold">{letter}.</strong>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Submit Controls */}
        <div className="mt-8 pt-6 border-t border-stone-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-stone-600 dark:text-slate-400 tabular-nums ${textSize}`}>
            Itemi cu cel puțin o variantă bifată: <strong>{answeredCount} / {ITEMS_PER_TEST}</strong>
          </p>

          {!isSubmitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-3 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              Finalizează testul și afișează punctajul
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRestart}
              className="px-6 py-3 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Test nou
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
