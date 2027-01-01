/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUp, ExternalLink, X } from 'lucide-react';
import { ActiveSection, HeroFramingHeader } from './components/HeroFramingHeader';
import { FontScale, PoemSection } from './components/PoemSection';
import { StructureSection } from './components/StructureSection';
import { AnalysisSection } from './components/AnalysisSection';
import { DictionarySection } from './components/DictionarySection';
import { MarginalArchiveRail } from './components/MarginalArchiveRail';
import {
  generateQuizSession,
  QuizSection,
  ShuffledQuizItem,
  TestPhase,
} from './components/QuizSection';
import { AccessGate, readInitialUnlockState } from './components/AccessGate';
import { GamesSection } from './components/GamesSection';
import { AmbientStarsAndBlossoms } from './components/AmbientStarsAndBlossoms';
import { GenezaSubTab, PassageTarget } from './types/navigation';

const COZORICI_YOUTUBE_ID = 't6bzuiCPxqw';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => readInitialUnlockState());
  const [isDark, setIsDark] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeTablouFilter, setActiveTablouFilter] = useState<number | 'all'>('all');
  const [selectedStructureTablou, setSelectedStructureTablou] = useState<number | 'all'>(1);
  const [activeAnalysisTopic, setActiveAnalysisTopic] = useState<string>('introducere');
  const [genezaSubTab, setGenezaSubTab] = useState<GenezaSubTab>('variante-trei');
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [isRecitationOpen, setIsRecitationOpen] = useState<boolean>(false);

  // Persistent quiz state (retained across proof passage inspections until abandoned or restarted)
  const [quizItems, setQuizItems] = useState<ShuffledQuizItem[]>(() => generateQuizSession());
  const [quizSelections, setQuizSelections] = useState<Record<string, string[]>>({});
  const [testPhase, setTestPhase] = useState<TestPhase>('idle');
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isAbandonModalOpen, setIsAbandonModalOpen] = useState<boolean>(false);
  const [isGamePlaying, setIsGamePlaying] = useState<boolean>(false);
  const [pendingGameExitAction, setPendingGameExitAction] = useState<(() => void) | null>(null);

  // Passage inspection context for left floating return rail ('Înapoi test' / 'Dicționar' / 'Înapoi structură' / 'Înapoi analiză')
  const [returnContext, setReturnContext] = useState<
    null | 'test' | 'dictionar' | 'structura' | 'analiza'
  >(null);
  const [lastQuizItemAnchor, setLastQuizItemAnchor] = useState<string | null>(null);
  const [lastDictionaryAnchor, setLastDictionaryAnchor] = useState<string | null>(null);
  const [highlightedStanza, setHighlightedStanza] = useState<number | null>(null);
  const [highlightedAnchorId, setHighlightedAnchorId] = useState<string | null>(null);
  const [highlightedTerm, setHighlightedTerm] = useState<string | null>(null);

  const isTestRunning = testPhase === 'running';

  const jumpInstantToId = (elementId: string, block: ScrollLogicalPosition = 'start') => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(elementId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Stopwatch ticks once per second strictly while testPhase === 'running'
  useEffect(() => {
    if (testPhase !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [testPhase]);

  // Sync fullscreen state when user presses Esc or toggles fullscreen natively
  useEffect(() => {
    const handleFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      setFontScale(active ? 'projector' : 'normal');
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Copy, save, right-click, drag, and print/DevTools shortcut protection (allows typing in inputs)
  useEffect(() => {
    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    const onBlockClipboard = (e: ClipboardEvent) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };
    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
    };
    const onSelectStart = (e: Event) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const editable = isEditable(e.target);

      if (
        e.key === 'F12' ||
        (mod && (key === 's' || key === 'u' || key === 'p')) ||
        (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))
      ) {
        e.preventDefault();
        return;
      }

      if (!editable && mod && (key === 'c' || key === 'x' || key === 'a')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('copy', onBlockClipboard);
    document.addEventListener('cut', onBlockClipboard);
    document.addEventListener('dragstart', onDragStart);
    document.addEventListener('selectstart', onSelectStart);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('copy', onBlockClipboard);
      document.removeEventListener('cut', onBlockClipboard);
      document.removeEventListener('dragstart', onDragStart);
      document.removeEventListener('selectstart', onSelectStart);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleToggleProjectorFullscreen = () => {
    const docEl = document.documentElement;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
      setFontScale('normal');
      return;
    }

    if (fontScale === 'projector') {
      setFontScale('normal');
      return;
    }

    setFontScale('projector');
    if (typeof docEl.requestFullscreen === 'function') {
      docEl.requestFullscreen().catch(() => {
        // Fallback when iframe blocks native fullscreen: keep expanded projector layout active
      });
    }
  };

  const runWithGameExitGuard = (action: () => void) => {
    if (activeSection === 'joaca' && isGamePlaying) {
      setPendingGameExitAction(() => action);
      return;
    }
    action();
  };

  const handleSelectSection = (section: ActiveSection) => {
    if (activeSection === 'joaca' && section === 'joaca') {
      return;
    }
    if (isTestRunning && section !== 'test') {
      setIsAbandonModalOpen(true);
      return;
    }
    runWithGameExitGuard(() => {
      setIsGamePlaying(false);
      setReturnContext(null);
      setHighlightedStanza(null);
      setHighlightedAnchorId(null);
      setHighlightedTerm(null);
      setActiveSection(section);
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const handleStartTest = () => {
    setQuizItems(generateQuizSession());
    setQuizSelections({});
    setElapsedSeconds(0);
    setReturnContext(null);
    setLastQuizItemAnchor(null);
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setTestPhase('running');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleOption = (itemId: string, optionId: string) => {
    if (testPhase !== 'running') return;
    setQuizSelections((prev) => {
      const current = prev[itemId] ?? [];
      if (current.includes(optionId)) {
        return { ...prev, [itemId]: current.filter((id) => id !== optionId) };
      }
      if (current.length >= 2) {
        return { ...prev, [itemId]: [current[1], optionId] };
      }
      return { ...prev, [itemId]: [...current, optionId] };
    });
  };

  const handleFinalizeTest = () => {
    if (testPhase !== 'running') return;
    setTestPhase('submitted');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleConfirmAbandonTest = () => {
    setIsAbandonModalOpen(false);
    setTestPhase('idle');
    setQuizSelections({});
    setElapsedSeconds(0);
    setReturnContext(null);
    setLastQuizItemAnchor(null);
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToPassage = (
    target: PassageTarget,
    origin: 'test' | 'dictionar',
    anchorId: string,
    highlightTerm: string | null = null
  ) => {
    setReturnContext(origin);
    setHighlightedTerm(highlightTerm);
    if (origin === 'test') {
      setLastQuizItemAnchor(anchorId);
    } else {
      setLastDictionaryAnchor(anchorId);
    }

    if (target.section === 'poem') {
      setActiveTablouFilter('all');
      setHighlightedAnchorId(null);
      setHighlightedStanza(target.stanzaNumber);
      setActiveSection('poem');
      jumpInstantToId(`strofa-${target.stanzaNumber}`, 'center');
      return;
    }

    setHighlightedStanza(null);

    if (target.section === 'structura') {
      setSelectedStructureTablou(target.tablouId);
      const destAnchor = target.anchorId ?? `struct-tablou-${target.tablouId}`;
      setHighlightedAnchorId(destAnchor);
      setActiveSection('structura');
      jumpInstantToId(destAnchor, 'center');
      return;
    }

    setActiveAnalysisTopic(target.topicId);
    if (target.genezaSubTab) {
      setGenezaSubTab(target.genezaSubTab);
    }
    const destAnchor = target.anchorId ?? 'analiza-continut';
    setHighlightedAnchorId(target.anchorId ?? null);
    setActiveSection('analiza');
    jumpInstantToId(destAnchor, target.anchorId ? 'center' : 'start');
  };

  const handleReturnToTest = () => {
    const anchor = lastQuizItemAnchor;
    setReturnContext(null);
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setActiveSection('test');
    jumpInstantToId(anchor ? `quiz-item-${anchor}` : 'quiz-result-banner', 'center');
  };

  const handleReturnToDictionary = () => {
    const anchor = lastDictionaryAnchor;
    setReturnContext(null);
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setActiveSection('dictionar');
    if (anchor) {
      jumpInstantToId(anchor, 'center');
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleReturnToStructure = () => {
    setReturnContext(null);
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setActiveSection('structura');
    jumpInstantToId('structura-continut', 'start');
  };

  const handleReturnToAnalysis = () => {
    setReturnContext(null);
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setActiveSection('analiza');
    jumpInstantToId('analiza-continut', 'start');
  };

  const handleJumpToPoemTablou = (tablouId: number) => {
    setReturnContext('structura');
    setHighlightedStanza(null);
    setHighlightedAnchorId(null);
    setHighlightedTerm(null);
    setActiveTablouFilter(tablouId);
    setActiveSection('poem');
    jumpInstantToId('poem-sheet', 'start');
  };

  const handleOpenStanzaFromSearch = (stanzaNumber: number) => {
    if (isTestRunning) return;
    runWithGameExitGuard(() => {
      setIsGamePlaying(false);
      setReturnContext(null);
      setHighlightedAnchorId(null);
      setHighlightedTerm(null);
      setActiveTablouFilter('all');
      setHighlightedStanza(stanzaNumber);
      setActiveSection('poem');
      jumpInstantToId(`strofa-${stanzaNumber}`, 'center');
    });
  };

  const handleOpenStructureFromSearch = (tablouId: number) => {
    if (isTestRunning) return;
    runWithGameExitGuard(() => {
      setIsGamePlaying(false);
      setReturnContext(null);
      setHighlightedStanza(null);
      setHighlightedAnchorId(null);
      setHighlightedTerm(null);
      setSelectedStructureTablou(tablouId);
      setActiveSection('structura');
      jumpInstantToId('structura-continut', 'start');
    });
  };

  const handleOpenAnalysisFromSearch = (topicId: string) => {
    if (isTestRunning) return;
    runWithGameExitGuard(() => {
      setIsGamePlaying(false);
      setReturnContext(null);
      setHighlightedStanza(null);
      setHighlightedAnchorId(null);
      setHighlightedTerm(null);
      setActiveAnalysisTopic(topicId);
      setActiveSection('analiza');
      jumpInstantToId('analiza-continut', 'start');
    });
  };

  const handleOpenDictionaryFromSearch = (anchorId: string) => {
    if (isTestRunning) return;
    runWithGameExitGuard(() => {
      setIsGamePlaying(false);
      setReturnContext(null);
      setHighlightedStanza(null);
      setHighlightedAnchorId(null);
      setHighlightedTerm(null);
      setActiveSection('dictionar');
      jumpInstantToId(anchorId, 'center');
    });
  };

  if (!isUnlocked) {
    return (
      <>
        <AmbientStarsAndBlossoms />
        <AccessGate
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onUnlock={() => setIsUnlocked(true)}
        />
      </>
    );
  }

  const showLeftTestAbandonRail = isTestRunning && activeSection === 'test';
  const showLeftBackToTestRail = !isTestRunning && returnContext === 'test' && activeSection !== 'test';
  const showLeftDictionaryRail =
    !isTestRunning && returnContext === 'dictionar' && activeSection !== 'dictionar';
  const showLeftStructureRail =
    !isTestRunning && returnContext === 'structura' && activeSection !== 'structura';
  const showLeftAnalysisRail =
    !isTestRunning && returnContext === 'analiza' && activeSection !== 'analiza';

  const mainPaddingClass =
    activeSection === 'home'
      ? ''
      : activeSection === 'joaca'
        ? 'pl-11 sm:pl-14 pr-11 sm:pr-14'
        : `pl-11 sm:pl-14 ${showLeftTestAbandonRail ? 'pr-24 sm:pr-28' : 'pr-11 sm:pr-14'}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] dark:bg-[#0B111E] text-stone-900 dark:text-slate-100 transition-colors duration-200">
      <AmbientStarsAndBlossoms />
      <HeroFramingHeader
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        fontScale={fontScale}
        isFullscreen={isFullscreen}
        onToggleProjectorFullscreen={handleToggleProjectorFullscreen}
        activeSection={activeSection}
        isTestRunning={isTestRunning}
        isGamePlaying={activeSection === 'joaca' && isGamePlaying}
        onAttemptAbandonTest={() => setIsAbandonModalOpen(true)}
        onSelectSection={handleSelectSection}
        onOpenRecitation={() => setIsRecitationOpen(true)}
        onOpenStanza={handleOpenStanzaFromSearch}
        onOpenStructureTablou={handleOpenStructureFromSearch}
        onOpenAnalysisTopic={handleOpenAnalysisFromSearch}
        onOpenDictionaryTerm={handleOpenDictionaryFromSearch}
      />

      <main className={`flex-1 ${mainPaddingClass}`}>
        {activeSection === 'home' && <MarginalArchiveRail />}

        {activeSection === 'poem' && (
          <PoemSection
            fontScale={fontScale}
            activeTablouFilter={activeTablouFilter}
            onSelectTablouFilter={(val) => {
              setHighlightedStanza(null);
              setHighlightedTerm(null);
              setActiveTablouFilter(val);
            }}
            onOpenRecitation={() => setIsRecitationOpen(true)}
            highlightedStanzaNumber={highlightedStanza}
            highlightedTerm={highlightedTerm}
          />
        )}

        {activeSection === 'structura' && (
          <StructureSection
            fontScale={fontScale}
            selectedTablou={selectedStructureTablou}
            onSelectTablou={(val) => {
              setHighlightedAnchorId(null);
              setHighlightedTerm(null);
              setSelectedStructureTablou(val);
            }}
            onJumpToPoemTablou={handleJumpToPoemTablou}
            highlightedAnchorId={highlightedAnchorId}
            highlightedTerm={highlightedTerm}
          />
        )}

        {activeSection === 'analiza' && (
          <AnalysisSection
            fontScale={fontScale}
            activeTopicId={activeAnalysisTopic}
            onSelectTopicId={(id) => {
              setHighlightedAnchorId(null);
              setHighlightedTerm(null);
              setActiveAnalysisTopic(id);
            }}
            genezaSubTab={genezaSubTab}
            onSelectGenezaSubTab={(tab) => {
              setHighlightedAnchorId(null);
              setHighlightedTerm(null);
              setGenezaSubTab(tab);
            }}
            onOpenPoem={() => {
              setReturnContext('analiza');
              setHighlightedStanza(null);
              setHighlightedAnchorId(null);
              setHighlightedTerm(null);
              setActiveTablouFilter('all');
              setActiveSection('poem');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            highlightedAnchorId={highlightedAnchorId}
            highlightedTerm={highlightedTerm}
          />
        )}

        {activeSection === 'dictionar' && (
          <DictionarySection
            fontScale={fontScale}
            onOpenPassage={(target, anchorId, highlightTerm) =>
              navigateToPassage(target, 'dictionar', anchorId, highlightTerm)
            }
          />
        )}

        {activeSection === 'test' && (
          <QuizSection
            fontScale={fontScale}
            items={quizItems}
            selections={quizSelections}
            testPhase={testPhase}
            elapsedSeconds={elapsedSeconds}
            onStartTest={handleStartTest}
            onToggleOption={handleToggleOption}
            onFinalizeTest={handleFinalizeTest}
            onStartNewTest={handleStartTest}
            onOpenProof={(target, quizItemId) => navigateToPassage(target, 'test', quizItemId)}
          />
        )}

        {activeSection === 'joaca' && (
          <GamesSection
            fontScale={fontScale}
            onGamePlayingChange={setIsGamePlaying}
          />
        )}
      </main>

      <footer className="border-t border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center text-sm text-stone-600 dark:text-slate-400">
          <span>„Luceafărul” de Mihai Eminescu (1883)</span>
        </div>
      </footer>

      {/* Left vertical edge rail button (never overlaps content due to <main> left gutter) */}
      {showLeftTestAbandonRail && (
        <button
          type="button"
          onClick={() => setIsAbandonModalOpen(true)}
          aria-label="Renunță la test și mergi spre lecții"
          className="fixed bottom-5 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-stone-400/90 dark:border-slate-600 bg-white/95 dark:bg-slate-900/95 text-stone-900 dark:text-amber-100 shadow-lg backdrop-blur-xs hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer flex flex-col items-center gap-1.5"
        >
          <span className="vertical-edge-label">Spre lecții</span>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}

      {showLeftBackToTestRail && (
        <button
          type="button"
          onClick={handleReturnToTest}
          aria-label="Înapoi"
          className="fixed bottom-5 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-emerald-700 dark:border-emerald-400 bg-emerald-800/95 dark:bg-emerald-600/95 text-white shadow-lg backdrop-blur-xs hover:bg-emerald-700 dark:hover:bg-emerald-500 transition-colors cursor-pointer flex flex-col items-center gap-1.5"
        >
          <span className="vertical-edge-label">Înapoi</span>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}

      {showLeftDictionaryRail && (
        <button
          type="button"
          onClick={handleReturnToDictionary}
          aria-label="Înapoi"
          className="fixed bottom-5 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-amber-800/70 dark:border-amber-400/70 bg-white/95 dark:bg-slate-900/95 text-amber-950 dark:text-amber-200 shadow-lg backdrop-blur-xs hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer flex flex-col items-center gap-1.5"
        >
          <span className="vertical-edge-label">Înapoi</span>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}

      {showLeftStructureRail && (
        <button
          type="button"
          onClick={handleReturnToStructure}
          aria-label="Înapoi"
          className="fixed bottom-5 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-amber-800/70 dark:border-amber-400/70 bg-white/95 dark:bg-slate-900/95 text-amber-950 dark:text-amber-200 shadow-lg backdrop-blur-xs hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer flex flex-col items-center gap-1.5"
        >
          <span className="vertical-edge-label">Înapoi</span>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}

      {showLeftAnalysisRail && (
        <button
          type="button"
          onClick={handleReturnToAnalysis}
          aria-label="Înapoi"
          className="fixed bottom-5 left-1.5 sm:left-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-amber-800/70 dark:border-amber-400/70 bg-white/95 dark:bg-slate-900/95 text-amber-950 dark:text-amber-200 shadow-lg backdrop-blur-xs hover:bg-amber-50 dark:hover:bg-slate-800 transition-colors cursor-pointer flex flex-col items-center gap-1.5"
        >
          <span className="vertical-edge-label">Înapoi</span>
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
        </button>
      )}

      {/* Right vertical edge rail button: ONLY 'Sus' on non-home pages */}
      {activeSection !== 'home' && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          aria-label="Mergi sus"
          className="fixed bottom-5 right-1.5 sm:right-2.5 z-40 px-2 py-3 text-xs sm:text-[13px] font-semibold border border-stone-900 dark:border-amber-400 bg-stone-900/95 dark:bg-amber-500/95 text-white dark:text-slate-950 shadow-lg backdrop-blur-xs hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer flex flex-col items-center gap-1.5"
        >
          <ArrowUp className="w-3.5 h-3.5 shrink-0" />
          <span className="vertical-edge-label">Sus</span>
        </button>
      )}

      {/* Inline Test Abandonment Confirmation Modal */}
      {isAbandonModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="abandon-test-title"
        >
          <div className="max-w-md w-full bg-[#FAF7F0] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 p-6 shadow-2xl space-y-4">
            <h3 id="abandon-test-title" className="text-lg font-bold text-stone-950 dark:text-amber-50">
              Renunți la testul în desfășurare?
            </h3>
            <p className="text-[15px] text-justify text-stone-700 dark:text-slate-300 leading-relaxed">
              Dacă părăsești testul acum, răspunsurile selectate și cronometrul vor fi anulate fără afișarea notei. Pentru a obține bilanțul imediat, folosește butonul cronometrului sau „Finalizează”.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsAbandonModalOpen(false)}
                className="px-4 py-2 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-900 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Continuă testul
              </button>
              <button
                type="button"
                onClick={handleConfirmAbandonTest}
                className="px-4 py-2 text-sm font-semibold bg-red-700 dark:bg-rose-600 text-white hover:bg-red-800 dark:hover:bg-rose-500 transition-colors cursor-pointer"
              >
                Da, spre lecții
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inline Game Exit Confirmation Modal */}
      {pendingGameExitAction && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="abandon-game-title"
        >
          <div className="max-w-md w-full bg-[#FAF7F0] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 p-6 shadow-2xl space-y-4">
            <h3 id="abandon-game-title" className="text-lg font-bold text-stone-950 dark:text-amber-50">
              Părăsești jocul în desfășurare?
            </h3>
            <p className="text-[15px] text-justify text-stone-700 dark:text-slate-300 leading-relaxed">
              Dacă părăsești jocul acum, scorul și performanța obținută în această partidă se vor pierde.
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setPendingGameExitAction(null)}
                className="px-4 py-2 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-stone-900 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Continuă jocul
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = pendingGameExitAction;
                  setPendingGameExitAction(null);
                  action();
                }}
                className="px-4 py-2 text-sm font-semibold bg-red-700 dark:bg-rose-600 text-white hover:bg-red-800 dark:hover:bg-rose-500 transition-colors cursor-pointer"
              >
                Da, părăsește jocul
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Audio Gheorghe Cozorici */}
      {isRecitationOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recitation-modal-title"
          onClick={() => setIsRecitationOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-[#FAF7F0] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 id="recitation-modal-title" className="text-lg font-bold text-stone-950 dark:text-amber-50">
                  Audio — Gheorghe Cozorici
                </h3>
                <p className="text-sm text-stone-600 dark:text-slate-400">
                  Înregistrare din Fonoteca Radio România Cultural
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsRecitationOpen(false)}
                aria-label="Închide audio"
                className="p-1.5 text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black border border-stone-300 dark:border-slate-700 overflow-hidden">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${COZORICI_YOUTUBE_ID}?autoplay=1&rel=0`}
                title='Gheorghe Cozorici recită „Luceafărul” de Mihai Eminescu'
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex justify-end">
              <a
                href={`https://www.youtube.com/watch?v=${COZORICI_YOUTUBE_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-900 dark:text-amber-300 hover:underline underline-offset-4"
              >
                <span>Deschide pe YouTube</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
