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
import { QuizSection } from './components/QuizSection';
import { AccessGate, readInitialUnlockState } from './components/AccessGate';
import { downloadGitHubPagesZip, isEditorEnvironment } from './utils/githubExport';

const COZORICI_YOUTUBE_ID = 't6bzuiCPxqw';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => readInitialUnlockState());
  const [isDark, setIsDark] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeTablouFilter, setActiveTablouFilter] = useState<number | 'all'>('all');
  const [selectedStructureTablou, setSelectedStructureTablou] = useState<number | 'all'>(1);
  const [activeAnalysisTopic, setActiveAnalysisTopic] = useState<string>('introducere');
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [quizSessionSeed, setQuizSessionSeed] = useState<number>(() => Date.now());
  const [isRecitationOpen, setIsRecitationOpen] = useState<boolean>(false);
  const [isExportingZip, setIsExportingZip] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string>('');

  const showEditorExport = isEditorEnvironment();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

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

      // Block DevTools, Save, View Source, Print everywhere
      if (
        e.key === 'F12' ||
        (mod && (key === 's' || key === 'u' || key === 'p')) ||
        (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))
      ) {
        e.preventDefault();
        return;
      }

      // Block Copy / Cut / Select-All outside input/textarea fields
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

  const handleSelectSection = (section: ActiveSection) => {
    if (section === 'test') {
      setQuizSessionSeed((prev) => prev + 1 + Math.floor(Math.random() * 1000));
    }
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToPoemTablou = (tablouId: number) => {
    setActiveTablouFilter(tablouId);
    setActiveSection('poem');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStanzaFromSearch = (stanzaNumber: number) => {
    setActiveTablouFilter('all');
    setActiveSection('poem');
    window.setTimeout(() => {
      const el = document.getElementById(`strofa-${stanzaNumber}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleOpenStructureFromSearch = (tablouId: number) => {
    setSelectedStructureTablou(tablouId);
    setActiveSection('structura');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAnalysisFromSearch = (topicId: string) => {
    setActiveAnalysisTopic(topicId);
    setActiveSection('analiza');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDictionaryFromSearch = (anchorId: string) => {
    setActiveSection('dictionar');
    window.setTimeout(() => {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleExportGitHubZip = async () => {
    if (isExportingZip) return;
    setIsExportingZip(true);
    setExportError('');
    try {
      await downloadGitHubPagesZip();
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Eroare la generarea arhivei ZIP.');
    } finally {
      setIsExportingZip(false);
    }
  };

  if (!isUnlocked) {
    return (
      <AccessGate
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onUnlock={() => setIsUnlocked(true)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] dark:bg-[#0B111E] text-stone-900 dark:text-slate-100 transition-colors duration-200">
      <HeroFramingHeader
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        fontScale={fontScale}
        isFullscreen={isFullscreen}
        onToggleProjectorFullscreen={handleToggleProjectorFullscreen}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenRecitation={() => setIsRecitationOpen(true)}
        onOpenStanza={handleOpenStanzaFromSearch}
        onOpenStructureTablou={handleOpenStructureFromSearch}
        onOpenAnalysisTopic={handleOpenAnalysisFromSearch}
        onOpenDictionaryTerm={handleOpenDictionaryFromSearch}
        showEditorExport={showEditorExport}
        isExportingZip={isExportingZip}
        exportError={exportError}
        onExportGitHubZip={handleExportGitHubZip}
      />

      <main className="flex-1">
        {activeSection === 'home' && <MarginalArchiveRail />}

        {activeSection === 'poem' && (
          <PoemSection
            fontScale={fontScale}
            activeTablouFilter={activeTablouFilter}
            onSelectTablouFilter={setActiveTablouFilter}
            onOpenRecitation={() => setIsRecitationOpen(true)}
          />
        )}

        {activeSection === 'structura' && (
          <StructureSection
            fontScale={fontScale}
            selectedTablou={selectedStructureTablou}
            onSelectTablou={setSelectedStructureTablou}
            onJumpToPoemTablou={handleJumpToPoemTablou}
          />
        )}

        {activeSection === 'analiza' && (
          <AnalysisSection
            fontScale={fontScale}
            activeTopicId={activeAnalysisTopic}
            onSelectTopicId={setActiveAnalysisTopic}
            onOpenPoem={() => {
              setActiveTablouFilter('all');
              handleSelectSection('poem');
            }}
          />
        )}

        {activeSection === 'dictionar' && <DictionarySection fontScale={fontScale} />}

        {activeSection === 'test' && (
          <QuizSection
            fontScale={fontScale}
            quizSessionSeed={quizSessionSeed}
            onRestartNewOrder={() =>
              setQuizSessionSeed((prev) => prev + 1 + Math.floor(Math.random() * 1000))
            }
          />
        )}
      </main>

      <footer className="border-t border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center text-sm text-stone-600 dark:text-slate-400">
          <span>„Luceafărul” de Mihai Eminescu (1883)</span>
        </div>
      </footer>

      {/* Floating scroll-following navigation buttons on all non-home pages */}
      {activeSection !== 'home' && (
        <nav
          aria-label="Navigare rapidă"
          className="fixed bottom-5 right-5 z-40 flex flex-col sm:flex-row items-end sm:items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleSelectSection('home')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold border border-stone-400/90 dark:border-slate-600 bg-white/95 dark:bg-slate-900/95 text-stone-900 dark:text-amber-100 shadow-lg backdrop-blur-xs hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>pag pornire</span>
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Derulează sus"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold border border-stone-900 dark:border-amber-400 bg-stone-900/95 dark:bg-amber-500/95 text-white dark:text-slate-950 shadow-lg backdrop-blur-xs hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowUp className="w-4 h-4 shrink-0" />
            <span>Sus</span>
          </button>
        </nav>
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
                title="Gheorghe Cozorici recită Luceafărul de Mihai Eminescu"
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

