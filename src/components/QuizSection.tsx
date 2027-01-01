import React, { useMemo } from 'react';
import { ArrowUpRight, Check, Play, RotateCcw, Square } from 'lucide-react';
import { QUIZ_ITEMS, QuizItem, QuizOption } from '../data/quizData';
import { PassageTarget } from '../types/navigation';
import { FontScale } from './PoemSection';
import { PoemHeroTitleBlock } from './RomanticMotifs';

export type TestPhase = 'idle' | 'running' | 'submitted';

export interface ShuffledQuizItem {
  id: string;
  question: string;
  options: QuizOption[];
}

interface QuizSectionProps {
  fontScale: FontScale;
  items: ShuffledQuizItem[];
  selections: Record<string, string[]>;
  testPhase: TestPhase;
  elapsedSeconds: number;
  onStartTest: () => void;
  onToggleOption: (itemId: string, optionId: string) => void;
  onFinalizeTest: () => void;
  onStartNewTest: () => void;
  onOpenProof: (target: PassageTarget, quizItemId: string) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const ITEMS_PER_TEST = 18;
const VERSE_ITEMS_COUNT = 9;
const ANALYSIS_ITEMS_COUNT = 9;

let previousTestIds = new Set<string>();

function pickDistinctSample(pool: QuizItem[], count: number, excludeIds: Set<string>): QuizItem[] {
  const fresh = shuffleArray(pool.filter((item) => !excludeIds.has(item.id)));
  if (fresh.length >= count) {
    return fresh.slice(0, count);
  }
  const fallback = shuffleArray(pool.filter((item) => excludeIds.has(item.id)));
  return [...fresh, ...fallback].slice(0, count);
}

export function generateQuizSession(): ShuffledQuizItem[] {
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

export function formatElapsedSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  fontScale,
  items,
  selections,
  testPhase,
  elapsedSeconds,
  onStartTest,
  onToggleOption,
  onFinalizeTest,
  onStartNewTest,
  onOpenProof,
}) => {
  const textSize = fontScale === 'projector' ? 'text-[17px]' : 'text-[15px]';
  const isSubmitted = testPhase === 'submitted';
  const isRunning = testPhase === 'running';

  const computeItemScore = (item: ShuffledQuizItem): number => {
    const selectedIds = selections[item.id] ?? [];
    if (selectedIds.length === 0) return 0;

    const correctIds = item.options.filter((o) => o.isCorrect).map((o) => o.id);
    const correctSelectedCount = selectedIds.filter((id) => correctIds.includes(id)).length;

    if (correctIds.length === 1) {
      return selectedIds.length === 1 && correctSelectedCount === 1 ? 5 : 0;
    }

    if (correctSelectedCount === 2) return 5;
    if (correctSelectedCount === 1) return 2.5;
    return 0;
  };

  const breakdown = useMemo(() => {
    let singleTotal = 0;
    let singleCorrect = 0;
    let doubleTotal = 0;
    let doubleCorrect = 0;
    let doublePartial = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    let totalScore = 0;

    for (const item of items) {
      const correctIds = item.options.filter((o) => o.isCorrect).map((o) => o.id);
      const selectedIds = selections[item.id] ?? [];
      const score = computeItemScore(item);
      totalScore += score;

      if (correctIds.length === 1) {
        singleTotal += 1;
        if (selectedIds.length === 0) {
          unansweredCount += 1;
        } else if (score === 5) {
          singleCorrect += 1;
        } else {
          wrongCount += 1;
        }
      } else {
        doubleTotal += 1;
        if (selectedIds.length === 0) {
          unansweredCount += 1;
        } else if (score === 5) {
          doubleCorrect += 1;
        } else if (score === 2.5) {
          doublePartial += 1;
        } else {
          wrongCount += 1;
        }
      }
    }

    return {
      singleTotal,
      singleCorrect,
      doubleTotal,
      doubleCorrect,
      doublePartial,
      wrongCount,
      unansweredCount,
      wrongOrUnanswered: wrongCount + unansweredCount,
      totalScore,
      answeredCount: items.length - unansweredCount,
    };
  }, [items, selections]);

  const optionLetters = ['A', 'B', 'C', 'D', 'E'];

  const renderRulesAndOrganization = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Card 1: Cerința + Baremul */}
      <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-stone-950 dark:text-amber-50 border-b border-stone-200 dark:border-slate-800 pb-2">
          Cerința
        </h3>

        <p className={`text-justify text-stone-700 dark:text-slate-300 leading-relaxed ${textSize}`}>
          Parcurgeți cei {ITEMS_PER_TEST} itemi și bifați toate variantele corecte (1 sau maximum 2 variante la fiecare item). Testul este cronometrat dinamic; navigarea în alte secțiuni rămâne blocată pe durata rezolvării, dacă nu renunțați la test prin butonul „Spre lecții”. Oprirea din cronometru sau finalizarea afișează bilanțul (la oprire prematură, răspunsurile corecte apar doar la itemii bifați).
        </p>

        <div className="space-y-1.5 pt-2 border-t border-stone-200/80 dark:border-slate-800">
          <h4 className="text-sm font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
            Baremul
          </h4>
          <ul className={`list-disc pl-5 space-y-1 text-justify text-stone-700 dark:text-slate-300 leading-relaxed ${textSize}`}>
            <li>5 puncte pentru fiecare item rezolvat integral corect (2,5 p dacă la un item cu 2 variante corecte este bifată o singură variantă corectă; 0 p dacă nu este bifată nicio variantă corectă sau dacă la un item cu răspuns unic se bifează o variantă greșită).</li>
            <li>Punctaj din itemi: <strong>90 p</strong> (<strong>9 p</strong>), la care se adaugă <strong>1 p</strong> (<strong>10 p</strong>) din oficiu → <strong>100 p (Nota 10,00)</strong>.</li>
          </ul>
        </div>
      </div>

      {/* Card 2: Organizare (separat) */}
      <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-6 shadow-sm space-y-3">
        <h3 className="text-lg font-bold text-stone-950 dark:text-amber-50 border-b border-stone-200 dark:border-slate-800 pb-2">
          Organizare
        </h3>
        <ul className={`list-disc pl-5 space-y-2 text-justify text-stone-700 dark:text-slate-300 leading-relaxed ${textSize}`}>
          <li>Banca de evaluare cuprinde {QUIZ_ITEMS.length} de itemi distincți.</li>
          <li>Fiecare test generează aleatoriu {ITEMS_PER_TEST} itemi noi: 50% ({VERSE_ITEMS_COUNT} itemi) din lectura atentă a versurilor și 50% ({ANALYSIS_ITEMS_COUNT} itemi) din structura, geneza și analiza operei.</li>
          <li>Fiecare item conține 5 variante de răspuns (A–E), amestecate dinamic la fiecare generare.</li>
          <li>După bilanț, variantele corecte ale itemilor bifați devin linkuri directe către pasajele care le dovedesc corectitudinea.</li>
        </ul>
      </div>
    </div>
  );

  const rawPointsOutOf100 = breakdown.totalScore + 10;
  const finalGrade = (rawPointsOutOf100 / 10).toFixed(2).replace('.', ',');

  return (
    <section
      id="test-grila"
      className="py-8 sm:py-12 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div className="max-w-5xl mx-auto px-2 sm:px-6 lg:px-8">
        {/* Shared Hero Title Block from Home (no buttons, no portraits) */}
        <div className="pb-6 border-b border-stone-200 dark:border-slate-800">
          <PoemHeroTitleBlock />
        </div>

        {/* Floating Dynamic Timer + Stop Button (ONLY digits and Stop symbol) */}
        {isRunning && (
          <button
            type="button"
            onClick={onFinalizeTest}
            aria-label="Oprește testul și afișează bilanțul"
            title="Oprește cronometrul și afișează bilanțul"
            className="fixed top-16 right-1.5 sm:right-3 z-40 w-20 sm:w-24 py-3 px-2 border-2 border-red-950 dark:border-rose-200 bg-red-700 dark:bg-rose-600 text-white shadow-2xl ring-2 ring-amber-300/80 dark:ring-amber-400/70 hover:bg-red-800 dark:hover:bg-rose-500 transition-colors cursor-pointer flex flex-col items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span className="font-mono-tabular text-lg sm:text-xl font-extrabold leading-none tracking-wider">
              {formatElapsedSeconds(elapsedSeconds)}
            </span>
            <Square className="w-5 h-5 sm:w-6 sm:h-6 fill-current" aria-hidden="true" />
          </button>
        )}

        {/* Pre-test View */}
        {testPhase === 'idle' && (
          <div className="mt-7 space-y-7">
            {renderRulesAndOrganization()}

            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={onStartTest}
                className="inline-flex items-center gap-2.5 px-7 py-3 text-base font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Începe testul</span>
              </button>
            </div>
          </div>
        )}

        {/* Result Card (caseta de bilanț) */}
        {isSubmitted && (
          <div
            id="quiz-result-banner"
            className="mt-6 p-6 bg-white dark:bg-[#11192B] border border-stone-300 dark:border-amber-500/60 shadow-sm space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-widest font-semibold text-stone-500 dark:text-slate-400">
                  Caseta de bilanț
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-stone-950 dark:text-amber-100 tabular-nums">
                  Nota finală: {finalGrade}
                </p>
                <p className={`text-stone-700 dark:text-slate-300 tabular-nums ${textSize}`}>
                  Punctaj itemi: <strong>{breakdown.totalScore.toString().replace('.', ',')} / 90 p</strong> +{' '}
                  <strong>1 p (10 p) din oficiu</strong> ={' '}
                  <strong>{rawPointsOutOf100.toString().replace('.', ',')} / 100 p</strong>
                </p>
                <p className="text-sm text-stone-600 dark:text-slate-400 tabular-nums">
                  Timp înregistrat: <strong>{formatElapsedSeconds(elapsedSeconds)}</strong> · Itemi bifați:{' '}
                  <strong>{breakdown.answeredCount} / {ITEMS_PER_TEST}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={onStartNewTest}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Test nou</span>
              </button>
            </div>

            {/* 3 Breakdown Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-stone-200 dark:border-slate-800">
              <div className="p-3.5 border border-emerald-700/40 bg-emerald-50/70 dark:bg-emerald-950/30 text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900 dark:text-emerald-300">
                  Itemi răspuns unic
                </p>
                <p className="mt-1 text-2xl font-bold font-mono-tabular text-emerald-950 dark:text-emerald-100">
                  {breakdown.singleCorrect} / {breakdown.singleTotal}
                </p>
                <p className="text-xs text-emerald-800/90 dark:text-emerald-300/90">
                  corecți din totalul de tip unic
                </p>
              </div>

              <div className="p-3.5 border border-emerald-700/40 bg-emerald-50/70 dark:bg-emerald-950/30 text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900 dark:text-emerald-300">
                  Itemi cu 2 variante
                </p>
                <p className="mt-1 text-2xl font-bold font-mono-tabular text-emerald-950 dark:text-emerald-100">
                  {breakdown.doubleCorrect} / {breakdown.doubleTotal}
                </p>
                <p className="text-xs text-emerald-800/90 dark:text-emerald-300/90 tabular-nums">
                  corecți integral
                  {breakdown.doublePartial > 0 ? ` · ${breakdown.doublePartial} parțial (2,5 p)` : ''}
                </p>
              </div>

              <div className="p-3.5 border border-rose-700/40 bg-rose-50/70 dark:bg-rose-950/30 text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-900 dark:text-rose-300">
                  Greșiți / nefăcuți
                </p>
                <p className="mt-1 text-2xl font-bold font-mono-tabular text-rose-950 dark:text-rose-100">
                  {breakdown.wrongOrUnanswered} / {ITEMS_PER_TEST}
                </p>
                <p className="text-xs text-rose-800/90 dark:text-rose-300/90 tabular-nums">
                  {breakdown.wrongCount} greșiți · {breakdown.unansweredCount} nefăcuți
                </p>
              </div>
            </div>

            {breakdown.unansweredCount > 0 && (
              <p className="text-xs text-stone-600 dark:text-slate-400 italic text-center">
                Feedback parțial: răspunsurile corecte sunt afișate doar pentru itemii la care ai bifat cel puțin o variantă.
              </p>
            )}
          </div>
        )}

        {/* Active / Graded Questions */}
        {(isRunning || isSubmitted) && (
          <>
            <details className="mt-5 bg-white/80 dark:bg-[#11192B]/80 border border-stone-200 dark:border-slate-800 p-3.5">
              <summary className="cursor-pointer text-sm font-semibold text-stone-800 dark:text-amber-200 select-none">
                Cerința, Baremul și Organizare
              </summary>
              <div className="mt-4">{renderRulesAndOrganization()}</div>
            </details>

            <div className="mt-7 space-y-6">
              {items.map((item, idx) => {
                const selectedIds = selections[item.id] ?? [];
                const isItemAnswered = selectedIds.length > 0;
                const itemScore = isSubmitted ? computeItemScore(item) : null;

                return (
                  <article
                    key={item.id}
                    id={`quiz-item-${item.id}`}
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
                            !isItemAnswered
                              ? 'border-stone-400/50 bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300'
                              : itemScore === 5
                                ? 'border-emerald-700/40 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                                : itemScore === 2.5
                                  ? 'border-amber-700/40 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
                                  : 'border-rose-700/40 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300'
                          }`}
                        >
                          {!isItemAnswered
                            ? 'Nefăcut · 0 / 5 p'
                            : itemScore === 2.5
                              ? 'Parțial · 2,5 / 5 p'
                              : `${itemScore.toString().replace('.', ',')} / 5 p`}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-2">
                      {item.options.map((opt, optIdx) => {
                        const checked = selectedIds.includes(opt.id);
                        const letter = optionLetters[optIdx];
                        // Partial feedback: ONLY reveal correct options if the student checked at least one option on this item!
                        const revealCorrect = isSubmitted && isItemAnswered;

                        let reviewStyle =
                          'border-stone-200 dark:border-slate-700 bg-[#FAF7F0]/60 dark:bg-slate-900/50 hover:bg-stone-100 dark:hover:bg-slate-800';
                        if (!isSubmitted && checked) {
                          reviewStyle =
                            'border-stone-900 dark:border-amber-400 bg-amber-100/60 dark:bg-amber-900/30';
                        } else if (isSubmitted && !isItemAnswered) {
                          reviewStyle = 'border-stone-200 dark:border-slate-800 opacity-75';
                        } else if (revealCorrect) {
                          if (opt.isCorrect && checked) {
                            reviewStyle =
                              'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/60';
                          } else if (opt.isCorrect && !checked) {
                            reviewStyle =
                              'border-emerald-600/70 border-dashed bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-100/60 dark:hover:bg-emerald-950/40';
                          } else if (!opt.isCorrect && checked) {
                            reviewStyle =
                              'border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                          } else {
                            reviewStyle = 'border-stone-200 dark:border-slate-800 opacity-75';
                          }
                        }

                        if (revealCorrect && opt.isCorrect && opt.proof) {
                          const proofTarget = opt.proof;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => onOpenProof(proofTarget, item.id)}
                              className={`w-full text-left p-3.5 border transition-colors flex flex-col gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${reviewStyle}`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className={`mt-0.5 w-5 h-5 border flex items-center justify-center shrink-0 ${
                                    checked
                                      ? 'border-emerald-700 bg-emerald-700 text-white'
                                      : 'border-emerald-600 bg-white dark:bg-slate-950'
                                  }`}
                                >
                                  {checked && <Check className="w-3.5 h-3.5" />}
                                </span>
                                <span className={`leading-relaxed text-justify text-stone-900 dark:text-slate-100 ${textSize}`}>
                                  <strong className="mr-1.5 font-semibold">{letter}.</strong>
                                  {opt.text}
                                </span>
                              </div>
                              <div className="pl-8 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300 underline underline-offset-2">
                                <span>
                                  {proofTarget.section === 'poem'
                                    ? `str. ${proofTarget.stanzaNumber}`
                                    : proofTarget.label}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                              </div>
                            </button>
                          );
                        }

                        if (isSubmitted) {
                          return (
                            <div
                              key={opt.id}
                              className={`w-full text-left p-3.5 border flex items-start gap-3 ${reviewStyle}`}
                            >
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 w-5 h-5 border flex items-center justify-center shrink-0 ${
                                  checked
                                    ? 'border-rose-700 bg-rose-700 text-white'
                                    : 'border-stone-400 dark:border-slate-600 bg-white dark:bg-slate-950'
                                }`}
                              >
                                {checked && <Check className="w-3.5 h-3.5" />}
                              </span>
                              <span className={`leading-relaxed text-justify text-stone-900 dark:text-slate-100 ${textSize}`}>
                                <strong className="mr-1.5 font-semibold">{letter}.</strong>
                                {opt.text}
                              </span>
                            </div>
                          );
                        }

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onToggleOption(item.id, opt.id)}
                            className={`w-full text-left p-3.5 border transition-colors flex items-start gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${reviewStyle}`}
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

            {/* Bottom Submit Control */}
            {isRunning && (
              <div className="mt-8 pt-6 border-t border-stone-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className={`text-stone-600 dark:text-slate-400 tabular-nums ${textSize}`}>
                  Itemi cu cel puțin o variantă bifată: <strong>{breakdown.answeredCount} / {ITEMS_PER_TEST}</strong>
                </p>

                <button
                  type="button"
                  onClick={onFinalizeTest}
                  className="px-6 py-3 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  Finalizează
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
