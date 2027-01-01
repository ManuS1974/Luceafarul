import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Flame,
  Gamepad2,
  Heart,
  HelpCircle,
  Info,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Square,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CHAT_SCENARIOS,
  ChatScenario,
  GAME_COMPLIMENTS,
  GAME_FAIL_REACTIONS,
  GameId,
  GAMES_CATALOG,
  LABYRINTH_MAPS,
  MEMORY_PAIRS,
  MemoryPair,
  QUOTE_DUEL_BANK,
  QuoteDuelQuestion,
  RHYME_PUZZLES,
  RhymePuzzle,
  RIDDLE_BANK,
  RiddleItem,
  SpeakerRole,
} from '../data/gamesData';
import { FontScale } from './PoemSection';
import { PoemHeroTitleBlock } from './RomanticMotifs';

interface GamesSectionProps {
  fontScale: FontScale;
  onGamePlayingChange?: (isPlaying: boolean) => void;
}

interface StoredPerf {
  value: number;
  label: string;
  higherIsBetter: boolean;
}

type PerfMap = Partial<Record<GameId, StoredPerf>>;

const PERF_STORAGE_KEY = 'luceafarul_game_perf_v1';

function readAllPerf(): PerfMap {
  try {
    const raw = window.localStorage.getItem(PERF_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as PerfMap) : {};
  } catch {
    return {};
  }
}

function saveGamePerf(id: GameId, perf: StoredPerf) {
  try {
    const current = readAllPerf();
    current[id] = perf;
    window.localStorage.setItem(PERF_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage errors in restricted iframes
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function playTone(enabled: boolean, freq: number, duration = 0.09, type: OscillatorType = 'sine') {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore blocked audio contexts cleanly
  }
}

/* ---------------- Reusable Performance Comparison Box ---------------- */
const PerfComparisonBadge: React.FC<{
  previous: StoredPerf | null;
  current: StoredPerf;
}> = ({ previous, current }) => {
  if (!previous) {
    return (
      <div className="mt-3 pt-3 border-t border-stone-200 dark:border-slate-700 text-xs sm:text-sm text-stone-700 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800 dark:text-amber-300">
          <Trophy className="w-4 h-4 shrink-0" />
          Prima performanță înregistrată: {current.label}
        </span>
      </div>
    );
  }

  const diff = current.higherIsBetter
    ? current.value - previous.value
    : previous.value - current.value;
  const verdict =
    diff > 0
      ? `Ai depășit ultima performanță (+${diff})`
      : diff === 0
        ? 'Ai egalat ultima performanță'
        : `Sub ultima performanță (${current.higherIsBetter ? diff : `-${Math.abs(diff)}`})`;
  const verdictTone =
    diff > 0
      ? 'text-emerald-800 dark:text-emerald-300'
      : diff === 0
        ? 'text-amber-800 dark:text-amber-300'
        : 'text-rose-800 dark:text-rose-300';

  return (
    <div className="mt-3 pt-3 border-t border-stone-200 dark:border-slate-700 space-y-1 text-xs sm:text-sm text-stone-700 dark:text-slate-300 tabular-nums">
      <p>
        Ultima performanță: <strong>{previous.label}</strong>
        <span aria-hidden="true"> · </span>
        Acum: <strong>{current.label}</strong>
      </p>
      <p className={`font-semibold inline-flex items-center gap-1.5 ${verdictTone}`}>
        <Trophy className="w-4 h-4 shrink-0" />
        {verdict}
      </p>
    </div>
  );
};

/* ---------------- Reusable Ordered Win/Fail Messages List on Summary Box ---------------- */
interface RoundReaction {
  text: string;
  kind: 'win' | 'fail';
}

const EarnedComplimentsList: React.FC<{ items: RoundReaction[] }> = ({ items }) => {
  if (items.length === 0) return null;
  const winCount = items.filter((m) => m.kind === 'win').length;
  const failCount = items.length - winCount;
  return (
    <div className="mt-3 pt-3 border-t border-stone-200 dark:border-slate-700 text-left max-w-2xl mx-auto">
      <p className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-slate-300 mb-2 text-center tabular-nums">
        Mesajele rundei:{' '}
        <span className="text-emerald-800 dark:text-emerald-300">{winCount} reușite</span>
        {' · '}
        <span className="text-rose-800 dark:text-rose-300">{failCount} greșeli</span>
      </p>
      <ol className="flex flex-wrap justify-center gap-1.5 text-xs sm:text-[13px] list-none">
        {items.map((item, i) => (
          <li
            key={`${i}-${item.kind}-${item.text}`}
            className={`px-2.5 py-1 border font-medium ${
              item.kind === 'win'
                ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-700/45 dark:border-emerald-400/50 text-emerald-950 dark:text-emerald-100'
                : 'bg-rose-50 dark:bg-rose-950/45 border-rose-700/45 dark:border-rose-400/50 text-rose-950 dark:text-rose-100'
            }`}
          >
            <span
              className={`font-bold mr-1 tabular-nums ${
                item.kind === 'win'
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-rose-800 dark:text-rose-300'
              }`}
            >
              {i + 1}.
            </span>
            {item.text}
          </li>
        ))}
      </ol>
    </div>
  );
};

/* ---------------- Reusable Opposite-End Icon-Only Arrow Nav ---------------- */
const ArrowOnlyNav: React.FC<{
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  nextHighlight?: boolean;
}> = ({ canPrev, canNext, onPrev, onNext, nextHighlight = false }) => (
  <div className="mt-5 pt-4 border-t border-stone-200 dark:border-slate-800 flex items-center justify-between gap-4">
    <button
      type="button"
      onClick={onPrev}
      disabled={!canPrev}
      aria-label="Anterior"
      title="Anterior"
      className="min-h-11 min-w-11 inline-flex items-center justify-center border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-900 dark:text-amber-100 hover:bg-stone-200 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
    >
      <ArrowLeft className="w-5 h-5" />
    </button>
    <button
      type="button"
      onClick={onNext}
      disabled={!canNext}
      aria-label="Următor"
      title="Următor"
      className={`min-h-11 min-w-11 inline-flex items-center justify-center border transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
        nextHighlight
          ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400'
          : 'border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-900 dark:text-amber-100 hover:bg-stone-200 dark:hover:bg-slate-800'
      }`}
    >
      <ArrowRight className="w-5 h-5" />
    </button>
  </div>
);

/* ---------------- Shared props for all 6 games ---------------- */
interface GameInstanceProps {
  roundKey: number;
  stopSignal: number;
  soundEnabled: boolean;
  onActiveStateChange: (active: boolean) => void;
  onPraise: () => void;
  onFail: () => void;
  onRecordPerf: (perf: StoredPerf) => void;
  previousPerf: StoredPerf | null;
  earnedCompliments: RoundReaction[];
}

/* ---------------- GAME 1: Cătălin vs Hyperion — Cine a zis? ---------------- */
const SPEAKERS: SpeakerRole[] = ['Cătălin', 'Cătălina', 'Luceafărul', 'Demiurgul'];
const QUOTE_ROUND_COUNT = 12;

const CineAZisGame: React.FC<GameInstanceProps> = ({
  roundKey,
  stopSignal,
  soundEnabled,
  onActiveStateChange,
  onPraise,
  onFail,
  onRecordPerf,
  previousPerf,
  earnedCompliments,
}) => {
  const [questions, setQuestions] = useState<QuoteDuelQuestion[]>(() =>
    shuffle(QUOTE_DUEL_BANK).slice(0, QUOTE_ROUND_COUNT)
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, SpeakerRole>>({});
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [stoppedEarly, setStoppedEarly] = useState(false);
  const recordedRef = useRef(false);
  const baselinePerfRef = useRef<StoredPerf | null>(previousPerf);

  useEffect(() => {
    setQuestions(shuffle(QUOTE_DUEL_BANK).slice(0, QUOTE_ROUND_COUNT));
    setIndex(0);
    setAnswers({});
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setStoppedEarly(false);
    recordedRef.current = false;
    baselinePerfRef.current = previousPerf;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey]);

  useEffect(() => {
    if (stopSignal > 0 && index < questions.length && !stoppedEarly) {
      setStoppedEarly(true);
    }
  }, [stopSignal, index, questions.length, stoppedEarly]);

  const finished = stoppedEarly || index >= questions.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.speaker ? 1 : 0),
    0
  );

  useEffect(() => {
    onActiveStateChange(!finished);
    if (finished && !recordedRef.current && (answeredCount > 0 || !stoppedEarly)) {
      recordedRef.current = true;
      onRecordPerf({
        value: score,
        label: `${score} p (${correctCount}/${questions.length} corecte)`,
        higherIsBetter: true,
      });
    }
  }, [
    finished,
    answeredCount,
    stoppedEarly,
    score,
    correctCount,
    questions.length,
    onActiveStateChange,
    onRecordPerf,
  ]);

  const current = questions[index];
  const picked = current ? answers[current.id] ?? null : null;

  const handleChoose = (role: SpeakerRole) => {
    if (picked || !current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: role }));
    if (role === current.speaker) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setScore((prev) => prev + 10 + (nextStreak >= 3 ? 5 : 0));
      playTone(soundEnabled, 660, 0.11, 'triangle');
      onPraise();
    } else {
      setStreak(0);
      playTone(soundEnabled, 220, 0.14, 'sawtooth');
      onFail();
    }
  };

  if (finished) {
    const rank =
      correctCount >= 10
        ? 'Maestru al sferelor'
        : correctCount >= 7
          ? 'Cunoscător iscusit'
          : 'Ucenic la castel';
    const currentPerf: StoredPerf = {
      value: score,
      label: `${score} p (${correctCount}/${questions.length} corecte)`,
      higherIsBetter: true,
    };

    return (
      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-6 sm:p-8 text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          {stoppedEarly ? 'Bilanț parțial (oprit)' : 'Partidă încheiată'}
        </p>
        <h4 className="text-2xl font-bold text-stone-950 dark:text-amber-50">{rank}</h4>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
          <span>Scor: <strong>{score} p</strong></span>
          <span aria-hidden="true">·</span>
          <span>Corecte: <strong>{correctCount} / {questions.length}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Răspunsuri date: <strong>{answeredCount}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Serie maximă: <strong>{bestStreak}</strong></span>
        </div>
        {(answeredCount > 0 || !stoppedEarly) && (
          <PerfComparisonBadge previous={baselinePerfRef.current} current={currentPerf} />
        )}
        <EarnedComplimentsList items={earnedCompliments} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
        <span>Runda {index + 1} / {questions.length}</span>
        <div className="flex items-center gap-3">
          <span>Scor: <strong className="text-stone-950 dark:text-amber-200">{score} p</strong></span>
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-800 dark:text-amber-300">
              <Flame className="w-4 h-4 shrink-0" />
              x{streak}
            </span>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-5 sm:p-8 shadow-sm">
        <blockquote className="text-lg sm:text-xl font-display italic text-center text-stone-950 dark:text-amber-50 leading-relaxed max-w-2xl mx-auto">
          {current.quote}
        </blockquote>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SPEAKERS.map((role) => {
            const isPicked = picked === role;
            const isRight = current.speaker === role;
            let btnClass =
              'border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-900 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800';
            if (picked) {
              if (isRight) {
                btnClass =
                  'border-emerald-700 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950';
              } else if (isPicked) {
                btnClass =
                  'border-rose-700 bg-rose-600 text-white dark:bg-rose-500 dark:text-slate-950';
              } else {
                btnClass =
                  'border-stone-200 dark:border-slate-800 bg-stone-100/60 dark:bg-slate-900/40 text-stone-500 dark:text-slate-500';
              }
            }

            return (
              <button
                key={role}
                type="button"
                disabled={Boolean(picked)}
                onClick={() => handleChoose(role)}
                className={`min-h-11 px-3 py-2.5 text-sm font-semibold border transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${btnClass}`}
              >
                {role}
              </button>
            );
          })}
        </div>

        {picked && (
          <p className="mt-5 text-sm text-stone-800 dark:text-slate-200 leading-relaxed">
            {picked === current.speaker ? (
              <span>
                <strong className="text-emerald-800 dark:text-emerald-300">Exact!</strong>{' '}
                {current.rightNote}
              </span>
            ) : (
              <span>
                <strong className="text-rose-800 dark:text-rose-300">Nu chiar!</strong>{' '}
                {current.wrongQuip[picked]} ({current.rightNote})
              </span>
            )}
          </p>
        )}

        <ArrowOnlyNav
          canPrev={index > 0}
          canNext={index < questions.length - 1 || Boolean(picked)}
          onPrev={() => setIndex((i) => Math.max(0, i - 1))}
          onNext={() => setIndex((i) => i + 1)}
          nextHighlight={Boolean(picked)}
        />
      </div>
    </div>
  );
};

/* ---------------- GAME 2: Zborul spre Demiurg — Labirint 6x6 (doar cu săgețile) ---------------- */
const ZborCosmicGame: React.FC<GameInstanceProps> = ({
  roundKey,
  stopSignal,
  soundEnabled,
  onActiveStateChange,
  onPraise,
  onFail,
  onRecordPerf,
  previousPerf,
  earnedCompliments,
}) => {
  const [mapIdx, setMapIdx] = useState(0);
  const currentMap = LABYRINTH_MAPS[mapIdx % LABYRINTH_MAPS.length];

  const [pos, setPos] = useState(currentMap.start);
  const [collected, setCollected] = useState<string[]>([]);
  const [disarmedTraps, setDisarmedTraps] = useState<string[]>([]);
  const [hearts, setHearts] = useState(3);
  const [steps, setSteps] = useState(0);
  const [statusMsg, setStatusMsg] = useState(
    'Adună cele 5 scântei și ajungi la Tronul Demiurgului!'
  );
  const [outcome, setOutcome] = useState<'playing' | 'won' | 'lost' | 'stopped'>('playing');
  const recordedRef = useRef(false);
  const baselinePerfRef = useRef<StoredPerf | null>(previousPerf);

  useEffect(() => {
    const nextIdx = roundKey <= 0 ? 0 : (roundKey - 1) % LABYRINTH_MAPS.length;
    const m = LABYRINTH_MAPS[nextIdx];
    setMapIdx(nextIdx);
    setPos(m.start);
    setCollected([]);
    setDisarmedTraps([]);
    setHearts(3);
    setSteps(0);
    setOutcome('playing');
    recordedRef.current = false;
    baselinePerfRef.current = previousPerf;
    setStatusMsg(`Harta ${nextIdx + 1}/${LABYRINTH_MAPS.length} („${m.name}”): adună 5 scântei și pășește la Tron!`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey]);

  useEffect(() => {
    if (stopSignal > 0 && outcome === 'playing') {
      setOutcome('stopped');
      setStatusMsg(`Zbor oprit: ${collected.length}/${currentMap.sparks.length} scântei în ${steps} pași.`);
    }
  }, [stopSignal, outcome, collected.length, currentMap.sparks.length, steps]);

  const computePerf = (): StoredPerf => {
    const value =
      outcome === 'won'
        ? Math.max(100, 300 - steps * 2 + hearts * 20)
        : collected.length * 15;
    const label =
      outcome === 'won'
        ? `${value} p (${currentMap.sparks.length}/5 scântei, ${steps} pași)`
        : `${value} p (${collected.length}/5 scântei, ${steps} pași)`;
    return { value, label, higherIsBetter: true };
  };

  useEffect(() => {
    const playing = outcome === 'playing';
    onActiveStateChange(playing);
    if (!playing && !recordedRef.current && (outcome !== 'stopped' || steps > 0)) {
      recordedRef.current = true;
      onRecordPerf(computePerf());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outcome]);

  const moveBy = (dr: number, dc: number) => {
    if (outcome !== 'playing') return;
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (nr < 0 || nr > 5 || nc < 0 || nc > 5) return;

    const isWall = currentMap.walls.some(([wr, wc]) => wr === nr && wc === nc);
    if (isWall) {
      setStatusMsg('Zid cosmic! Ocolește pe altă cale.');
      playTone(soundEnabled, 180, 0.06, 'sine');
      return;
    }

    const coordKey = `${nr},${nc}`;
    const trap = currentMap.traps.find((t) => t.r === nr && t.c === nc);
    if (trap && !disarmedTraps.includes(coordKey)) {
      const nextHearts = hearts - 1;
      setHearts(nextHearts);
      setDisarmedTraps((prev) => [...prev, coordKey]);
      playTone(soundEnabled, 200, 0.16, 'sawtooth');
      onFail();
      if (nextHearts <= 0) {
        setStatusMsg(`${trap.quip} Ai rămas fără vieți — reia zborul!`);
        setOutcome('lost');
      } else {
        setStatusMsg(`${trap.quip} (-1 viață)`);
      }
      return;
    }

    setPos({ r: nr, c: nc });
    setSteps((s) => s + 1);

    let nextCollected = collected;
    const isSpark = currentMap.sparks.some(([sr, sc]) => sr === nr && sc === nc);
    if (isSpark && !collected.includes(coordKey)) {
      nextCollected = [...collected, coordKey];
      setCollected(nextCollected);
      playTone(soundEnabled, 740, 0.1, 'triangle');
      onPraise();
      setStatusMsg(
        nextCollected.length === currentMap.sparks.length
          ? 'Toate cele 5 scântei adunate! Poarta Demiurgului este deschisă!'
          : `Scânteie culeasă (${nextCollected.length}/5)!`
      );
    }

    if (nr === currentMap.gate.r && nc === currentMap.gate.c) {
      if (nextCollected.length >= currentMap.sparks.length) {
        setOutcome('won');
        playTone(soundEnabled, 880, 0.2, 'triangle');
        onPraise();
        setStatusMsg(`Ai ajuns la Demiurg în ${steps + 1} pași!`);
      } else {
        setStatusMsg(
          `Mai ai nevoie de ${currentMap.sparks.length - nextCollected.length} scântei pentru a deschide Tronul!`
        );
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (outcome !== 'playing') return;
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        moveBy(-1, 0);
      } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        moveBy(1, 0);
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        moveBy(0, -1);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        moveBy(0, 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (outcome !== 'playing') {
    const currentPerf = computePerf();
    return (
      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-6 sm:p-8 text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          {outcome === 'won'
            ? 'Zbor izbutit'
            : outcome === 'lost'
              ? 'Zbor întrerupt'
              : 'Bilanț parțial (oprit)'}
        </p>
        <h4 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
          {outcome === 'won'
            ? 'Ai atins Tronul Demiurgului!'
            : outcome === 'lost'
              ? 'Ispitele lutului te-au oprit'
              : 'Harta a rămas neîncheiată'}
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
          <span>Harta: <strong>{currentMap.name}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Scântei: <strong>{collected.length} / {currentMap.sparks.length}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Pași: <strong>{steps}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Vieți: <strong>{hearts} / 3</strong></span>
        </div>
        {(outcome !== 'stopped' || steps > 0) && (
          <PerfComparisonBadge previous={baselinePerfRef.current} current={currentPerf} />
        )}
        <EarnedComplimentsList items={earnedCompliments} />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200 dark:border-slate-800 text-sm tabular-nums">
        <span className="font-semibold text-stone-900 dark:text-amber-100">
          {currentMap.name} ({mapIdx + 1}/{LABYRINTH_MAPS.length})
        </span>
        <div className="flex flex-wrap items-center gap-3 text-stone-700 dark:text-slate-300">
          <span>
            Scântei: <strong>{collected.length} / {currentMap.sparks.length}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>Pași: <strong>{steps}</strong></span>
          <span aria-hidden="true">·</span>
          <span
            className="inline-flex items-center gap-0.5 text-red-700 dark:text-rose-400"
            aria-label={`${hearts} vieți`}
          >
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-4 h-4 ${i < hearts ? 'fill-current' : 'opacity-25'}`}
              />
            ))}
          </span>
        </div>
      </div>

      <p className="text-sm font-medium text-center py-2 px-3 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/60 text-stone-800 dark:text-slate-200">
        {statusMsg}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 flex justify-center">
          <div
            className="grid grid-cols-6 gap-1.5 w-full max-w-[340px] sm:max-w-[390px] aspect-square p-2 bg-[#0F172A] border border-slate-700 select-none"
            role="grid"
            aria-label="Tabla labirintului cosmic"
          >
            {Array.from({ length: 36 }).map((_, idx) => {
              const r = Math.floor(idx / 6);
              const c = idx % 6;
              const coordKey = `${r},${c}`;
              const isPlayer = pos.r === r && pos.c === c;
              const isWall = currentMap.walls.some(([wr, wc]) => wr === r && wc === c);
              const isSpark =
                currentMap.sparks.some(([sr, sc]) => sr === r && sc === c) &&
                !collected.includes(coordKey);
              const trap = currentMap.traps.find((t) => t.r === r && t.c === c);
              const isActiveTrap = Boolean(trap) && !disarmedTraps.includes(coordKey);
              const isGate = currentMap.gate.r === r && currentMap.gate.c === c;

              let cellStyle = 'bg-slate-900/90 border-slate-800 text-slate-300';
              if (isWall) cellStyle = 'bg-slate-700 border-slate-600 text-slate-500';
              else if (isPlayer)
                cellStyle = 'bg-amber-400 border-amber-200 text-slate-950 font-bold shadow-md';
              else if (isGate)
                cellStyle =
                  collected.length >= currentMap.sparks.length
                    ? 'bg-emerald-500 border-emerald-300 text-slate-950 font-bold'
                    : 'bg-indigo-900/80 border-amber-500/60 text-amber-200';
              else if (isSpark) cellStyle = 'bg-amber-950/60 border-amber-500/50 text-amber-300';
              else if (isActiveTrap) cellStyle = 'bg-rose-950/60 border-rose-500/50 text-rose-300';

              return (
                <div
                  key={coordKey}
                  role="gridcell"
                  aria-label={
                    isPlayer
                      ? 'Luceafărul'
                      : isGate
                        ? 'Tronul Demiurgului'
                        : isSpark
                          ? 'Scânteie'
                          : isActiveTrap
                            ? trap?.label
                            : isWall
                              ? 'Zid'
                              : `Câmp ${r + 1},${c + 1}`
                  }
                  className={`border flex items-center justify-center text-base sm:text-lg ${cellStyle}`}
                >
                  {isPlayer ? (
                    <span title="Hyperion">★</span>
                  ) : isGate ? (
                    <span title="Tronul Demiurgului">☉</span>
                  ) : isSpark ? (
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : isActiveTrap ? (
                    <span title={trap?.label} className="text-sm sm:text-base">
                      ✕
                    </span>
                  ) : isWall ? (
                    <span aria-hidden="true" className="w-2.5 h-2.5 bg-slate-500/70" />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center gap-4">
          <div className="grid grid-cols-3 gap-2 w-44" role="group" aria-label="Control direcție prin săgeți">
            <div />
            <button
              type="button"
              onClick={() => moveBy(-1, 0)}
              aria-label="Sus"
              className="min-h-12 min-w-12 flex items-center justify-center border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 hover:bg-amber-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
            <div />
            <button
              type="button"
              onClick={() => moveBy(0, -1)}
              aria-label="Stânga"
              className="min-h-12 min-w-12 flex items-center justify-center border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 hover:bg-amber-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => moveBy(1, 0)}
              aria-label="Jos"
              className="min-h-12 min-w-12 flex items-center justify-center border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 hover:bg-amber-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowDown className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => moveBy(0, 1)}
              aria-label="Dreapta"
              className="min-h-12 min-w-12 flex items-center justify-center border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 hover:bg-amber-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-xs text-stone-600 dark:text-slate-400 space-y-1 text-center">
            <p className="font-semibold text-stone-800 dark:text-amber-200">
              Mișcare exclusiv cu săgețile (tastatură / WASD / butoane)
            </p>
            <p>★ Luceafărul · ☉ Tronul Demiurgului</p>
            <p>✦ Scântei (5) · ✕ Capcane pământești</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- GAME 3: Vânătoarea de rime (10 din 16 catrene) ---------------- */
const RHYME_ROUND_COUNT = 10;

interface RhymeEntryState {
  solved: boolean;
  wrongTried: boolean;
  feedback: string | null;
}

const VanatoareRimeGame: React.FC<GameInstanceProps> = ({
  roundKey,
  stopSignal,
  soundEnabled,
  onActiveStateChange,
  onPraise,
  onFail,
  onRecordPerf,
  previousPerf,
  earnedCompliments,
}) => {
  const [puzzles, setPuzzles] = useState<RhymePuzzle[]>(() =>
    shuffle(RHYME_PUZZLES).slice(0, RHYME_ROUND_COUNT)
  );
  const [optionsMap, setOptionsMap] = useState<Record<string, string[]>>({});
  const [states, setStates] = useState<Record<string, RhymeEntryState>>({});
  const [idx, setIdx] = useState(0);
  const [stoppedEarly, setStoppedEarly] = useState(false);
  const recordedRef = useRef(false);
  const baselinePerfRef = useRef<StoredPerf | null>(previousPerf);

  useEffect(() => {
    const nextList = shuffle(RHYME_PUZZLES).slice(0, RHYME_ROUND_COUNT);
    const map: Record<string, string[]> = {};
    nextList.forEach((p) => {
      map[p.id] = shuffle([p.answer, ...p.decoys]);
    });
    setPuzzles(nextList);
    setOptionsMap(map);
    setStates({});
    setIdx(0);
    setStoppedEarly(false);
    recordedRef.current = false;
    baselinePerfRef.current = previousPerf;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey]);

  useEffect(() => {
    if (stopSignal > 0 && idx < puzzles.length && !stoppedEarly) {
      setStoppedEarly(true);
    }
  }, [stopSignal, idx, puzzles.length, stoppedEarly]);

  const finished = stoppedEarly || idx >= puzzles.length;
  const solvedCount = puzzles.reduce((acc, p) => acc + (states[p.id]?.solved ? 1 : 0), 0);
  const firstTryCount = puzzles.reduce(
    (acc, p) => acc + (states[p.id]?.solved && !states[p.id]?.wrongTried ? 1 : 0),
    0
  );

  useEffect(() => {
    onActiveStateChange(!finished);
    if (finished && !recordedRef.current && (solvedCount > 0 || !stoppedEarly)) {
      recordedRef.current = true;
      onRecordPerf({
        value: firstTryCount,
        label: `${firstTryCount}/${puzzles.length} din prima (${solvedCount} rezolvate)`,
        higherIsBetter: true,
      });
    }
  }, [
    finished,
    solvedCount,
    firstTryCount,
    puzzles.length,
    stoppedEarly,
    onActiveStateChange,
    onRecordPerf,
  ]);

  const current = puzzles[idx];
  const currentState: RhymeEntryState = current
    ? states[current.id] ?? { solved: false, wrongTried: false, feedback: null }
    : { solved: false, wrongTried: false, feedback: null };
  const optionsOrder = current
    ? optionsMap[current.id] ?? [current.answer, ...current.decoys]
    : [];

  const handlePickWord = (word: string) => {
    if (!current || currentState.solved) return;
    if (word === current.answer) {
      setStates((prev) => ({
        ...prev,
        [current.id]: {
          solved: true,
          wrongTried: currentState.wrongTried,
          feedback: current.explanation,
        },
      }));
      playTone(soundEnabled, 698, 0.12, 'triangle');
      onPraise();
    } else {
      setStates((prev) => ({
        ...prev,
        [current.id]: {
          solved: false,
          wrongTried: true,
          feedback: current.funnyMistake,
        },
      }));
      playTone(soundEnabled, 210, 0.12, 'sawtooth');
      onFail();
    }
  };

  if (finished) {
    const currentPerf: StoredPerf = {
      value: firstTryCount,
      label: `${firstTryCount}/${puzzles.length} din prima (${solvedCount} rezolvate)`,
      higherIsBetter: true,
    };
    return (
      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-6 sm:p-8 text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          {stoppedEarly ? 'Bilanț parțial (oprit)' : 'Manuscris salvat'}
        </p>
        <h4 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
          {firstTryCount >= 8 ? 'Ureche muzicală de maestru!' : 'Atelier încheiat!'}
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
          <span>Din prima: <strong>{firstTryCount} / {puzzles.length}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Catrene rezolvate: <strong>{solvedCount} / {puzzles.length}</strong></span>
        </div>
        {(solvedCount > 0 || !stoppedEarly) && (
          <PerfComparisonBadge previous={baselinePerfRef.current} current={currentPerf} />
        )}
        <EarnedComplimentsList items={earnedCompliments} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-stone-700 dark:text-slate-300 tabular-nums">
        <span>Catrenul {idx + 1} / {puzzles.length}</span>
        <span>Din prima: <strong>{firstTryCount}</strong></span>
      </div>

      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-5 sm:p-8 shadow-sm">
        <div className="max-w-md mx-auto text-center space-y-1 text-lg sm:text-xl font-display text-stone-950 dark:text-amber-50 leading-relaxed">
          {current.stanzaLines.map((line, lIdx) => {
            if (lIdx !== current.missingLineIndex) {
              return <p key={lIdx}>{line}</p>;
            }
            const filled = currentState.solved ? line.replace('[ ___ ]', current.answer) : line;
            return (
              <p
                key={lIdx}
                className={
                  currentState.solved
                    ? 'font-bold text-emerald-800 dark:text-emerald-300'
                    : 'text-amber-900 dark:text-amber-300 font-semibold'
                }
              >
                {filled}
              </p>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto">
          {optionsOrder.map((word) => {
            const isAnswer = word === current.answer;
            return (
              <button
                key={word}
                type="button"
                disabled={currentState.solved}
                onClick={() => handlePickWord(word)}
                className={`min-h-11 px-3 py-2 text-sm font-semibold border transition-colors cursor-pointer disabled:cursor-default ${
                  currentState.solved && isAnswer
                    ? 'border-emerald-700 bg-emerald-600 text-white'
                    : 'border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-900 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        {currentState.feedback && (
          <p
            className={`mt-5 text-sm leading-relaxed text-center ${
              currentState.solved
                ? 'text-emerald-900 dark:text-emerald-200'
                : 'text-rose-800 dark:text-rose-300'
            }`}
          >
            {currentState.feedback}
          </p>
        )}

        <ArrowOnlyNav
          canPrev={idx > 0}
          canNext={idx < puzzles.length - 1 || currentState.solved}
          onPrev={() => setIdx((i) => Math.max(0, i - 1))}
          onNext={() => setIdx((i) => i + 1)}
          nextHighlight={currentState.solved}
        />
      </div>
    </div>
  );
};

/* ---------------- GAME 4: Memorie Astrală (6 perechi = 12 cartonașe: identice & înrudite) ---------------- */
interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
  note: string;
}

const BOARD_PAIRS_COUNT = 6;

function buildMemoryDeck(): { deck: MemoryCard[]; selectedPairs: MemoryPair[] } {
  const identicalPool = shuffle(MEMORY_PAIRS.filter((p) => p.matchKind === 'identic')).slice(0, 2);
  const relatedPool = shuffle(MEMORY_PAIRS.filter((p) => p.matchKind === 'înrudit')).slice(0, 4);
  const selectedPairs = shuffle([...identicalPool, ...relatedPool]);

  const cards: MemoryCard[] = [];
  selectedPairs.forEach((p) => {
    cards.push({ uid: `${p.pairId}-a`, pairId: p.pairId, label: p.left, note: p.note });
    cards.push({ uid: `${p.pairId}-b`, pairId: p.pairId, label: p.right, note: p.note });
  });
  return { deck: shuffle(cards), selectedPairs };
}

const MemorieAstralaGame: React.FC<GameInstanceProps> = ({
  roundKey,
  stopSignal,
  soundEnabled,
  onActiveStateChange,
  onPraise,
  onFail,
  onRecordPerf,
  previousPerf,
  earnedCompliments,
}) => {
  const [{ deck }, setBoard] = useState(() => buildMemoryDeck());
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [lastMatchNote, setLastMatchNote] = useState<string | null>(null);
  const [stoppedEarly, setStoppedEarly] = useState(false);
  const recordedRef = useRef(false);
  const baselinePerfRef = useRef<StoredPerf | null>(previousPerf);

  useEffect(() => {
    setBoard(buildMemoryDeck());
    setFlippedIds([]);
    setMatchedPairs([]);
    setMoves(0);
    setLocked(false);
    setLastMatchNote(null);
    setStoppedEarly(false);
    recordedRef.current = false;
    baselinePerfRef.current = previousPerf;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey]);

  useEffect(() => {
    if (stopSignal > 0 && matchedPairs.length < BOARD_PAIRS_COUNT && !stoppedEarly) {
      setStoppedEarly(true);
    }
  }, [stopSignal, matchedPairs.length, stoppedEarly]);

  const allFound = matchedPairs.length === BOARD_PAIRS_COUNT;
  const finished = stoppedEarly || allFound;

  useEffect(() => {
    onActiveStateChange(!finished);
    if (finished && !recordedRef.current && (allFound || moves > 0)) {
      recordedRef.current = true;
      onRecordPerf({
        value: allFound ? moves : 99 - matchedPairs.length,
        label: allFound
          ? `${moves} mutări (6/6 perechi)`
          : `${matchedPairs.length}/6 perechi în ${moves} mutări`,
        higherIsBetter: false,
      });
    }
  }, [
    finished,
    allFound,
    moves,
    matchedPairs.length,
    onActiveStateChange,
    onRecordPerf,
  ]);

  const handleFlip = (card: MemoryCard) => {
    if (locked || finished) return;
    if (matchedPairs.includes(card.pairId) || flippedIds.includes(card.uid)) return;

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = card;
      if (first && first.pairId === second.pairId) {
        setMatchedPairs((prev) => [...prev, card.pairId]);
        setFlippedIds([]);
        setLastMatchNote(card.note);
        playTone(soundEnabled, 740, 0.11, 'triangle');
        onPraise();
      } else {
        setLocked(true);
        playTone(soundEnabled, 240, 0.08, 'sine');
        onFail();
        window.setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  if (finished) {
    const rank =
      allFound && moves <= 9
        ? 'Geniu solitar!'
        : allFound && moves <= 13
          ? 'Observator stelar!'
          : allFound
            ? 'Paj jucăuș al curții!'
            : 'Bilanț parțial';
    const currentPerf: StoredPerf = {
      value: allFound ? moves : 99 - matchedPairs.length,
      label: allFound
        ? `${moves} mutări (6/6 perechi)`
        : `${matchedPairs.length}/6 perechi în ${moves} mutări`,
      higherIsBetter: false,
    };
    return (
      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-6 sm:p-8 text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          {stoppedEarly && !allFound ? 'Bilanț parțial (oprit)' : 'Tabla completată'}
        </p>
        <h4 className="text-2xl font-bold text-stone-950 dark:text-amber-50">{rank}</h4>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
          <span>Perechi: <strong>{matchedPairs.length} / {BOARD_PAIRS_COUNT}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Mutări: <strong>{moves}</strong></span>
        </div>
        {(allFound || moves > 0) && (
          <PerfComparisonBadge previous={baselinePerfRef.current} current={currentPerf} />
        )}
        <EarnedComplimentsList items={earnedCompliments} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 px-3.5 py-2.5 border border-amber-800/40 dark:border-amber-400/40 bg-amber-50/70 dark:bg-amber-950/25 text-xs sm:text-sm text-stone-800 dark:text-amber-100">
        <Info className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5" />
        <p>
          <strong>Reține:</strong> cartonașele pereche pot fi <strong>identice</strong> (același text) sau doar{' '}
          <strong>înrudite ca sens</strong> (de ex. rol liric și simbolul său).
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
        <span>Perechi găsite: <strong>{matchedPairs.length} / {BOARD_PAIRS_COUNT}</strong></span>
        <span>Mutări: <strong>{moves}</strong></span>
      </div>

      {lastMatchNote && (
        <p className="text-xs sm:text-sm px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-700/40 text-emerald-900 dark:text-emerald-200 text-center">
          {lastMatchNote}
        </p>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
        {deck.map((card) => {
          const isMatched = matchedPairs.includes(card.pairId);
          const isFlipped = isMatched || flippedIds.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              disabled={isMatched || locked}
              onClick={() => handleFlip(card)}
              className={`min-h-[84px] sm:min-h-[104px] p-2.5 border text-center flex items-center justify-center transition-transform duration-150 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                isMatched
                  ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-semibold'
                  : isFlipped
                    ? 'border-amber-700 dark:border-amber-400 bg-white dark:bg-[#11192B] text-stone-950 dark:text-amber-50 font-semibold shadow-sm'
                    : 'border-stone-400/80 dark:border-slate-700 bg-stone-900 dark:bg-slate-800 text-amber-300 hover:bg-stone-800 dark:hover:bg-slate-700'
              }`}
            >
              {isFlipped ? (
                <span className="text-xs sm:text-sm leading-snug">{card.label}</span>
              ) : (
                <span className="font-display italic text-xl select-none" aria-hidden="true">
                  ★
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- GAME 5: Chat din Castel (10 din 20 scenarii — parodie declarată) ---------------- */
const CHAT_ROUND_COUNT = 10;

const ChatCastelGame: React.FC<GameInstanceProps> = ({
  roundKey,
  stopSignal,
  soundEnabled,
  onActiveStateChange,
  onPraise,
  onFail,
  onRecordPerf,
  previousPerf,
  earnedCompliments,
}) => {
  const [scenarios, setScenarios] = useState<ChatScenario[]>(() =>
    shuffle(CHAT_SCENARIOS).slice(0, CHAT_ROUND_COUNT)
  );
  const [optionsMap, setOptionsMap] = useState<Record<string, string[]>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [stoppedEarly, setStoppedEarly] = useState(false);
  const recordedRef = useRef(false);
  const baselinePerfRef = useRef<StoredPerf | null>(previousPerf);

  useEffect(() => {
    const next = shuffle(CHAT_SCENARIOS).slice(0, CHAT_ROUND_COUNT);
    const map: Record<string, string[]> = {};
    next.forEach((s) => {
      map[s.id] = shuffle([s.correctReply, ...s.decoys]);
    });
    setScenarios(next);
    setOptionsMap(map);
    setAnswers({});
    setIdx(0);
    setScore(0);
    setStreak(0);
    setStoppedEarly(false);
    recordedRef.current = false;
    baselinePerfRef.current = previousPerf;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey]);

  useEffect(() => {
    if (stopSignal > 0 && idx < scenarios.length && !stoppedEarly) {
      setStoppedEarly(true);
    }
  }, [stopSignal, idx, scenarios.length, stoppedEarly]);

  const finished = stoppedEarly || idx >= scenarios.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = scenarios.reduce(
    (acc, s) => acc + (answers[s.id] === s.correctReply ? 1 : 0),
    0
  );

  useEffect(() => {
    onActiveStateChange(!finished);
    if (finished && !recordedRef.current && (answeredCount > 0 || !stoppedEarly)) {
      recordedRef.current = true;
      onRecordPerf({
        value: score,
        label: `${score} p (${correctCount}/${scenarios.length} replici)`,
        higherIsBetter: true,
      });
    }
  }, [
    finished,
    answeredCount,
    stoppedEarly,
    score,
    correctCount,
    scenarios.length,
    onActiveStateChange,
    onRecordPerf,
  ]);

  const current = scenarios[idx];
  const picked = current ? answers[current.id] ?? null : null;
  const options = current ? optionsMap[current.id] ?? [current.correctReply, ...current.decoys] : [];

  const handleChoose = (reply: string) => {
    if (!current || picked) return;
    setAnswers((prev) => ({ ...prev, [current.id]: reply }));
    if (reply === current.correctReply) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((prev) => prev + 10 + (nextStreak >= 3 ? 5 : 0));
      playTone(soundEnabled, 720, 0.11, 'triangle');
      onPraise();
    } else {
      setStreak(0);
      playTone(soundEnabled, 220, 0.13, 'sawtooth');
      onFail();
    }
  };

  if (finished) {
    const currentPerf: StoredPerf = {
      value: score,
      label: `${score} p (${correctCount}/${scenarios.length} replici)`,
      higherIsBetter: true,
    };
    return (
      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-6 sm:p-8 text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          {stoppedEarly ? 'Bilanț parțial (oprit)' : 'Conversație încheiată'}
        </p>
        <h4 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
          {correctCount >= 8 ? 'Cronicar de aur al castelului!' : 'Chat închis cu zâmbet!'}
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
          <span>Scor: <strong>{score} p</strong></span>
          <span aria-hidden="true">·</span>
          <span>Corecte: <strong>{correctCount} / {scenarios.length}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Răspunsuri date: <strong>{answeredCount}</strong></span>
        </div>
        {(answeredCount > 0 || !stoppedEarly) && (
          <PerfComparisonBadge previous={baselinePerfRef.current} current={currentPerf} />
        )}
        <EarnedComplimentsList items={earnedCompliments} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
        <span>Mesajul {idx + 1} / {scenarios.length}</span>
        <div className="flex items-center gap-3">
          <span>Scor: <strong className="text-stone-950 dark:text-amber-200">{score} p</strong></span>
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-800 dark:text-amber-300">
              <Flame className="w-4 h-4 shrink-0" />
              x{streak}
            </span>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>{current.contextTag}</span>
        </div>

        {/* Incoming Chat Bubble */}
        <div className="flex flex-col items-start gap-1 max-w-xl">
          <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
            {current.sender}
          </span>
          <div className="bg-[#FAF7F0] dark:bg-slate-800 border border-stone-300 dark:border-slate-600 px-4 py-3 text-sm sm:text-base text-stone-950 dark:text-amber-50 leading-relaxed">
            {current.incomingMsg}
          </div>
        </div>

        <p className="text-xs font-semibold text-stone-600 dark:text-slate-400 text-right">
          Răspunde ca: <span className="text-stone-950 dark:text-amber-200">{current.responder}</span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {options.map((reply) => {
            const isPicked = picked === reply;
            const isRight = reply === current.correctReply;
            let btnClass =
              'border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-900 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800';
            if (picked) {
              if (isRight) {
                btnClass =
                  'border-emerald-700 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950';
              } else if (isPicked) {
                btnClass =
                  'border-rose-700 bg-rose-600 text-white dark:bg-rose-500 dark:text-slate-950';
              } else {
                btnClass =
                  'border-stone-200 dark:border-slate-800 bg-stone-100/60 dark:bg-slate-900/40 text-stone-500 dark:text-slate-500';
              }
            }
            return (
              <button
                key={reply}
                type="button"
                disabled={Boolean(picked)}
                onClick={() => handleChoose(reply)}
                className={`min-h-11 px-3.5 py-2.5 text-sm text-left font-medium border transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${btnClass}`}
              >
                {reply}
              </button>
            );
          })}
        </div>

        {picked && (
          <p className="text-sm text-stone-800 dark:text-slate-200 leading-relaxed">
            <strong
              className={
                picked === current.correctReply
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-rose-800 dark:text-rose-300'
              }
            >
              {picked === current.correctReply ? 'Replica corectă!' : 'Ups, altă direcție!'}{' '}
            </strong>
            {current.note}
          </p>
        )}

        <ArrowOnlyNav
          canPrev={idx > 0}
          canNext={idx < scenarios.length - 1 || Boolean(picked)}
          onPrev={() => setIdx((i) => Math.max(0, i - 1))}
          onNext={() => setIdx((i) => i + 1)}
          nextHighlight={Boolean(picked)}
        />
      </div>
    </div>
  );
};

/* ---------------- GAME 6: Ghicitorile Sferelor (10 din 20 ghicitori cu 2 indicii) ---------------- */
const RIDDLE_ROUND_COUNT = 10;

const GhicitoriSferelorGame: React.FC<GameInstanceProps> = ({
  roundKey,
  stopSignal,
  soundEnabled,
  onActiveStateChange,
  onPraise,
  onFail,
  onRecordPerf,
  previousPerf,
  earnedCompliments,
}) => {
  const [riddles, setRiddles] = useState<RiddleItem[]>(() =>
    shuffle(RIDDLE_BANK).slice(0, RIDDLE_ROUND_COUNT)
  );
  const [optionsMap, setOptionsMap] = useState<Record<string, string[]>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hintRevealed, setHintRevealed] = useState<Record<string, boolean>>({});
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [stoppedEarly, setStoppedEarly] = useState(false);
  const recordedRef = useRef(false);
  const baselinePerfRef = useRef<StoredPerf | null>(previousPerf);

  useEffect(() => {
    const next = shuffle(RIDDLE_BANK).slice(0, RIDDLE_ROUND_COUNT);
    const map: Record<string, string[]> = {};
    next.forEach((r) => {
      map[r.id] = shuffle([r.answer, ...r.decoys]);
    });
    setRiddles(next);
    setOptionsMap(map);
    setAnswers({});
    setHintRevealed({});
    setIdx(0);
    setScore(0);
    setStoppedEarly(false);
    recordedRef.current = false;
    baselinePerfRef.current = previousPerf;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey]);

  useEffect(() => {
    if (stopSignal > 0 && idx < riddles.length && !stoppedEarly) {
      setStoppedEarly(true);
    }
  }, [stopSignal, idx, riddles.length, stoppedEarly]);

  const finished = stoppedEarly || idx >= riddles.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = riddles.reduce(
    (acc, r) => acc + (answers[r.id] === r.answer ? 1 : 0),
    0
  );

  useEffect(() => {
    onActiveStateChange(!finished);
    if (finished && !recordedRef.current && (answeredCount > 0 || !stoppedEarly)) {
      recordedRef.current = true;
      onRecordPerf({
        value: score,
        label: `${score} p (${correctCount}/${riddles.length} ghicite)`,
        higherIsBetter: true,
      });
    }
  }, [
    finished,
    answeredCount,
    stoppedEarly,
    score,
    correctCount,
    riddles.length,
    onActiveStateChange,
    onRecordPerf,
  ]);

  const current = riddles[idx];
  const picked = current ? answers[current.id] ?? null : null;
  const usedHint2 = current ? Boolean(hintRevealed[current.id]) : false;
  const options = current ? optionsMap[current.id] ?? [current.answer, ...current.decoys] : [];

  const handleChoose = (opt: string) => {
    if (!current || picked) return;
    setAnswers((prev) => ({ ...prev, [current.id]: opt }));
    if (opt === current.answer) {
      setScore((prev) => prev + (usedHint2 ? 5 : 10));
      playTone(soundEnabled, 780, 0.12, 'triangle');
      onPraise();
    } else {
      playTone(soundEnabled, 210, 0.13, 'sawtooth');
      onFail();
    }
  };

  if (finished) {
    const currentPerf: StoredPerf = {
      value: score,
      label: `${score} p (${correctCount}/${riddles.length} ghicite)`,
      higherIsBetter: true,
    };
    return (
      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-6 sm:p-8 text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          {stoppedEarly ? 'Bilanț parțial (oprit)' : 'Ghicitori dezlegate'}
        </p>
        <h4 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
          {score >= 80 ? 'Înțelept al sferelor!' : 'Simțul misterelor e viu!'}
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
          <span>Scor: <strong>{score} p</strong></span>
          <span aria-hidden="true">·</span>
          <span>Ghicite: <strong>{correctCount} / {riddles.length}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Răspunsuri date: <strong>{answeredCount}</strong></span>
        </div>
        {(answeredCount > 0 || !stoppedEarly) && (
          <PerfComparisonBadge previous={baselinePerfRef.current} current={currentPerf} />
        )}
        <EarnedComplimentsList items={earnedCompliments} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-stone-700 dark:text-slate-300 tabular-nums">
        <span>Ghicitoarea {idx + 1} / {riddles.length}</span>
        <span>Scor: <strong className="text-stone-950 dark:text-amber-200">{score} p</strong></span>
      </div>

      <div className="bg-white dark:bg-[#11192B] border border-stone-300 dark:border-slate-700 p-5 sm:p-8 shadow-sm space-y-5">
        <div className="space-y-3 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-900 dark:text-amber-300">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Indiciul 1 ({usedHint2 ? '5 p' : '10 p'})</span>
          </div>
          <p className="text-base sm:text-lg font-display italic text-stone-950 dark:text-amber-50 leading-relaxed">
            {current.clue1}
          </p>

          {usedHint2 ? (
            <div className="p-3 bg-[#FAF7F0] dark:bg-slate-900/70 border border-amber-700/40 text-sm text-stone-800 dark:text-amber-100 leading-relaxed">
              <strong className="text-amber-900 dark:text-amber-300">Indiciul 2: </strong>
              {current.clue2}
            </div>
          ) : (
            !picked && (
              <button
                type="button"
                onClick={() => setHintRevealed((prev) => ({ ...prev, [current.id]: true }))}
                className="min-h-10 px-4 py-1.5 text-xs font-semibold border border-amber-800/60 dark:border-amber-400/60 text-amber-950 dark:text-amber-200 hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Arată al 2-lea indiciu (valoare 5 p)
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl mx-auto">
          {options.map((opt) => {
            const isPicked = picked === opt;
            const isRight = opt === current.answer;
            let btnClass =
              'border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-900 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800';
            if (picked) {
              if (isRight) {
                btnClass =
                  'border-emerald-700 bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950';
              } else if (isPicked) {
                btnClass =
                  'border-rose-700 bg-rose-600 text-white dark:bg-rose-500 dark:text-slate-950';
              } else {
                btnClass =
                  'border-stone-200 dark:border-slate-800 bg-stone-100/60 dark:bg-slate-900/40 text-stone-500 dark:text-slate-500';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={Boolean(picked)}
                onClick={() => handleChoose(opt)}
                className={`min-h-11 px-3.5 py-2.5 text-sm font-semibold border transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${btnClass}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked && (
          <p className="text-sm text-center text-stone-800 dark:text-slate-200 leading-relaxed">
            <strong
              className={
                picked === current.answer
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-rose-800 dark:text-rose-300'
              }
            >
              {picked === current.answer ? 'Ai ghicit!' : `Răspunsul era: ${current.answer}.`}{' '}
            </strong>
            {current.explanation}
          </p>
        )}

        <ArrowOnlyNav
          canPrev={idx > 0}
          canNext={idx < riddles.length - 1 || Boolean(picked)}
          onPrev={() => setIdx((i) => Math.max(0, i - 1))}
          onNext={() => setIdx((i) => i + 1)}
          nextHighlight={Boolean(picked)}
        />
      </div>
    </div>
  );
};

/* ---------------- MAIN JOACĂ PAGE ---------------- */
export const GamesSection: React.FC<GamesSectionProps> = ({
  fontScale,
  onGamePlayingChange,
}) => {
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [roundKey, setRoundKey] = useState<number>(0);
  const [stopSignal, setStopSignal] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [currentGameInProgress, setCurrentGameInProgress] = useState<boolean>(false);
  const [perfMap, setPerfMap] = useState<PerfMap>(() => readAllPerf());
  const [compliment, setCompliment] = useState<{
    id: number;
    text: string;
    kind: 'win' | 'fail';
  } | null>(null);
  const [earnedCompliments, setEarnedCompliments] = useState<RoundReaction[]>([]);
  const lastComplimentRef = useRef<string | null>(null);
  const lastFailRef = useRef<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const activeMeta = activeGameId ? GAMES_CATALOG.find((g) => g.id === activeGameId) ?? null : null;

  useEffect(() => {
    const isPlaying = Boolean(activeGameId) && currentGameInProgress;
    onGamePlayingChange?.(isPlaying);
  }, [activeGameId, currentGameInProgress, onGamePlayingChange]);

  useEffect(() => {
    return () => {
      onGamePlayingChange?.(false);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [onGamePlayingChange]);

  const handlePraise = useCallback(() => {
    const pool =
      GAME_COMPLIMENTS.length > 1 && lastComplimentRef.current
        ? GAME_COMPLIMENTS.filter((c) => c !== lastComplimentRef.current)
        : GAME_COMPLIMENTS;
    const text = pool[Math.floor(Math.random() * pool.length)];
    lastComplimentRef.current = text;
    setEarnedCompliments((prev) => [...prev, { text, kind: 'win' }]);
    setCompliment({ id: Date.now() + Math.random(), text, kind: 'win' });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setCompliment(null);
    }, 3200);
  }, []);

  const handleFail = useCallback(() => {
    const pool =
      GAME_FAIL_REACTIONS.length > 1 && lastFailRef.current
        ? GAME_FAIL_REACTIONS.filter((c) => c !== lastFailRef.current)
        : GAME_FAIL_REACTIONS;
    const text = pool[Math.floor(Math.random() * pool.length)];
    lastFailRef.current = text;
    setEarnedCompliments((prev) => [...prev, { text, kind: 'fail' }]);
    setCompliment({ id: Date.now() + Math.random(), text, kind: 'fail' });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setCompliment(null);
    }, 2600);
  }, []);

  const handleRecordPerf = useCallback((gameId: GameId, perf: StoredPerf) => {
    saveGamePerf(gameId, perf);
    setPerfMap((prev) => ({ ...prev, [gameId]: perf }));
  }, []);

  const resetRoundFeedback = () => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setCompliment(null);
    setEarnedCompliments([]);
    lastComplimentRef.current = null;
    lastFailRef.current = null;
  };

  const openGame = (id: GameId) => {
    setActiveGameId(id);
    setCurrentGameInProgress(true);
    setRoundKey((k) => k + 1);
    setStopSignal(0);
    resetRoundFeedback();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const restartCurrentGame = () => {
    setCurrentGameInProgress(true);
    setRoundKey((k) => k + 1);
    setStopSignal(0);
    resetRoundFeedback();
  };

  const backToAllGames = () => {
    setActiveGameId(null);
    setCurrentGameInProgress(false);
    setStopSignal(0);
    resetRoundFeedback();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <section
      id="joaca"
      className="py-6 sm:py-10 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div
        className={`${
          fontScale === 'projector' ? 'max-w-none' : 'max-w-6xl'
        } mx-auto px-3 sm:px-6 lg:px-8`}
      >
        {/* Identical Home Poem Hero Title Block (no buttons, no portraits) */}
        <div className="mb-6 pb-5 border-b border-stone-200 dark:border-slate-800">
          <PoemHeroTitleBlock />
        </div>

        {/* Fun Youth Title + Sound Control (old "Joacă" heading & subtitle removed) */}
        <div className="pb-4 border-b border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-amber-50 flex items-center gap-2.5">
            <Gamepad2 className="w-6 h-6 text-amber-800 dark:text-amber-400 shrink-0" />
            <span>Labirintul de vibe: Hai în sfera lui Hyperion!</span>
          </h2>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? 'Oprește sunetul jocurilor' : 'Pornește sunetul jocurilor'}
            title={soundEnabled ? 'Sunet activat' : 'Sunet oprit'}
            className="min-h-10 min-w-10 inline-flex items-center justify-center p-2 border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        {/* View 1: All 6 Games Grid (ONLY titles & rules — no spoiler taglines) */}
        {!activeMeta && (
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            {GAMES_CATALOG.map((game) => {
              const lastPerf = perfMap[game.id];
              return (
                <article
                  key={game.id}
                  className="flex flex-col justify-between bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-5 sm:p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-mono-tabular font-semibold text-amber-900 dark:text-amber-300">
                        Joc {game.number}
                      </p>
                      {lastPerf && (
                        <span className="text-[11px] font-medium text-stone-600 dark:text-slate-400 tabular-nums">
                          Ultimul: {lastPerf.label}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-xl font-bold text-stone-950 dark:text-amber-50">
                      {game.title}
                    </h3>

                    <div className="mt-4 pt-3 border-t border-stone-200/80 dark:border-slate-800">
                      <p className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-400 mb-1.5">
                        Reguli
                      </p>
                      <ul className="space-y-1.5 list-disc pl-5 text-sm text-justify text-stone-700 dark:text-slate-300 leading-relaxed">
                        {game.rules.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-200/80 dark:border-slate-800 flex justify-end">
                    <button
                      type="button"
                      onClick={() => openGame(game.id)}
                      className="min-h-11 px-5 py-2.5 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                    >
                      Pornește jocul
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* View 2: Single Active Game */}
        {activeMeta && (
          <div className="mt-6 space-y-5">
            <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-4 sm:p-5 shadow-sm">
              <p className="text-xs font-mono-tabular font-semibold text-amber-900 dark:text-amber-300">
                Joc {activeMeta.number}
              </p>
              <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50">
                {activeMeta.title}
              </h3>
            </div>

            {/* Permanently visible rules panel */}
            <div className="bg-white/90 dark:bg-[#11192B]/90 border border-stone-300/80 dark:border-slate-700/80 p-4">
              <p className="text-sm font-bold text-stone-900 dark:text-amber-200 inline-flex items-center gap-1.5 mb-2">
                <Check className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                <span>Reguli de joc</span>
              </p>
              <ul className="space-y-1 list-disc pl-5 text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
                {activeMeta.rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            {activeMeta.id === 'cine-a-zis' && (
              <CineAZisGame
                roundKey={roundKey}
                stopSignal={stopSignal}
                soundEnabled={soundEnabled}
                onActiveStateChange={setCurrentGameInProgress}
                onPraise={handlePraise}
                onFail={handleFail}
                onRecordPerf={(p) => handleRecordPerf('cine-a-zis', p)}
                previousPerf={perfMap['cine-a-zis'] ?? null}
                earnedCompliments={earnedCompliments}
              />
            )}
            {activeMeta.id === 'zbor-cosmic' && (
              <ZborCosmicGame
                roundKey={roundKey}
                stopSignal={stopSignal}
                soundEnabled={soundEnabled}
                onActiveStateChange={setCurrentGameInProgress}
                onPraise={handlePraise}
                onFail={handleFail}
                onRecordPerf={(p) => handleRecordPerf('zbor-cosmic', p)}
                previousPerf={perfMap['zbor-cosmic'] ?? null}
                earnedCompliments={earnedCompliments}
              />
            )}
            {activeMeta.id === 'vanatoare-rime' && (
              <VanatoareRimeGame
                roundKey={roundKey}
                stopSignal={stopSignal}
                soundEnabled={soundEnabled}
                onActiveStateChange={setCurrentGameInProgress}
                onPraise={handlePraise}
                onFail={handleFail}
                onRecordPerf={(p) => handleRecordPerf('vanatoare-rime', p)}
                previousPerf={perfMap['vanatoare-rime'] ?? null}
                earnedCompliments={earnedCompliments}
              />
            )}
            {activeMeta.id === 'memorie-astrala' && (
              <MemorieAstralaGame
                roundKey={roundKey}
                stopSignal={stopSignal}
                soundEnabled={soundEnabled}
                onActiveStateChange={setCurrentGameInProgress}
                onPraise={handlePraise}
                onFail={handleFail}
                onRecordPerf={(p) => handleRecordPerf('memorie-astrala', p)}
                previousPerf={perfMap['memorie-astrala'] ?? null}
                earnedCompliments={earnedCompliments}
              />
            )}
            {activeMeta.id === 'chat-castel' && (
              <ChatCastelGame
                roundKey={roundKey}
                stopSignal={stopSignal}
                soundEnabled={soundEnabled}
                onActiveStateChange={setCurrentGameInProgress}
                onPraise={handlePraise}
                onFail={handleFail}
                onRecordPerf={(p) => handleRecordPerf('chat-castel', p)}
                previousPerf={perfMap['chat-castel'] ?? null}
                earnedCompliments={earnedCompliments}
              />
            )}
            {activeMeta.id === 'ghicitori-sferelor' && (
              <GhicitoriSferelorGame
                roundKey={roundKey}
                stopSignal={stopSignal}
                soundEnabled={soundEnabled}
                onActiveStateChange={setCurrentGameInProgress}
                onPraise={handlePraise}
                onFail={handleFail}
                onRecordPerf={(p) => handleRecordPerf('ghicitori-sferelor', p)}
                previousPerf={perfMap['ghicitori-sferelor'] ?? null}
                earnedCompliments={earnedCompliments}
              />
            )}
          </div>
        )}
      </div>

      {/* Sudden non-blocking success compliment (3.2s) or funny fail reaction (2.6s) */}
      {compliment && (
        <div
          key={compliment.id}
          aria-live="polite"
          className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 py-2 border shadow-xl text-sm font-bold tracking-tight whitespace-nowrap ${
            compliment.kind === 'win'
              ? 'bg-stone-950/92 dark:bg-amber-400/95 text-amber-200 dark:text-slate-950 border-amber-500/60 dark:border-stone-900'
              : 'bg-rose-800/95 dark:bg-rose-500/95 text-white dark:text-slate-950 border-rose-950 dark:border-rose-200'
          }`}
        >
          {compliment.kind === 'win' ? '★' : '✦'} {compliment.text}
        </div>
      )}

      {/* Floating „(Re)Începe” left-top vertical edge button from the moment a game is opened */}
      {activeMeta && (
        <button
          type="button"
          onClick={restartCurrentGame}
          aria-label="(Re)Începe jocul"
          title="(Re)Începe"
          className="fixed top-20 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-stone-900 dark:border-amber-400 bg-stone-900/95 dark:bg-amber-500/95 text-white dark:text-slate-950 shadow-lg hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span className="vertical-edge-label">(Re)Începe</span>
        </button>
      )}

      {/* Floating „Jocuri” left vertical edge button to return to all games */}
      {activeMeta && (
        <button
          type="button"
          onClick={backToAllGames}
          aria-label="Înapoi la toate jocurile"
          className="fixed bottom-5 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-amber-800/70 dark:border-amber-400/70 bg-white/95 dark:bg-slate-900/95 text-amber-950 dark:text-amber-200 shadow-lg backdrop-blur-xs hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          <span className="vertical-edge-label">Jocuri</span>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}

      {/* Floating Stop Symbol Button while game is active */}
      {activeMeta && currentGameInProgress && (
        <button
          type="button"
          onClick={() => setStopSignal((s) => s + 1)}
          aria-label="Oprește jocul și afișează bilanțul"
          title="Oprește jocul"
          className="fixed top-20 right-1.5 sm:right-2.5 z-40 min-h-11 min-w-11 inline-flex items-center justify-center border border-rose-700 dark:border-rose-400 bg-rose-700/95 dark:bg-rose-500/95 text-white dark:text-slate-950 shadow-lg hover:bg-rose-800 dark:hover:bg-rose-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
        >
          <Square className="w-4 h-4 fill-current" />
        </button>
      )}

      {/* Floating „Rundă nouă” button right after summary is displayed */}
      {activeMeta && !currentGameInProgress && (
        <button
          type="button"
          onClick={restartCurrentGame}
          aria-label="Rundă nouă"
          className="fixed top-20 right-1.5 sm:right-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-emerald-700 dark:border-emerald-400 bg-emerald-800/95 dark:bg-emerald-500/95 text-white dark:text-slate-950 shadow-lg hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-colors cursor-pointer flex flex-col items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          <span className="vertical-edge-label">Rundă nouă</span>
        </button>
      )}
    </section>
  );
};
