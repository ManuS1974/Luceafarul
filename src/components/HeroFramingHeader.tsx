import React, { useState } from 'react';
import { BookOpen, Gamepad2, Headphones, Maximize2, Minimize2, Monitor, Moon, Sun, X } from 'lucide-react';
import {
  ArchivalImage,
  ArchivalPortrait,
  EMINESCU_PORTRAITS,
  PoemHeroTitleBlock,
} from './RomanticMotifs';
import { SearchBarHome } from './SearchBarHome';
import { FontScale } from './PoemSection';
import { ANALYSIS_TOPICS } from '../data/analysisData';

export type ActiveSection = 'home' | 'poem' | 'structura' | 'analiza' | 'dictionar' | 'test' | 'joaca';

interface HeroFramingHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  fontScale: FontScale;
  isFullscreen: boolean;
  onToggleProjectorFullscreen: () => void;
  activeSection: ActiveSection;
  isTestRunning?: boolean;
  isGamePlaying?: boolean;
  onAttemptAbandonTest?: () => void;
  onSelectSection: (section: ActiveSection) => void;
  onOpenRecitation: () => void;
  onOpenStanza: (stanzaNumber: number) => void;
  onOpenStructureTablou: (tablouId: number) => void;
  onOpenAnalysisTopic: (topicId: string) => void;
  onOpenDictionaryTerm: (anchorId: string) => void;
}

export const HeroFramingHeader: React.FC<HeroFramingHeaderProps> = ({
  isDark,
  onToggleTheme,
  fontScale,
  isFullscreen,
  onToggleProjectorFullscreen,
  activeSection,
  isTestRunning = false,
  isGamePlaying = false,
  onAttemptAbandonTest,
  onSelectSection,
  onOpenRecitation,
  onOpenStanza,
  onOpenStructureTablou,
  onOpenAnalysisTopic,
  onOpenDictionaryTerm,
}) => {
  const [selectedPortrait, setSelectedPortrait] = useState<ArchivalPortrait | null>(null);

  const leftPortraits = EMINESCU_PORTRAITS.slice(0, 2);
  const rightPortraits = EMINESCU_PORTRAITS.slice(2, 4);

  const renderPortraitCard = (portrait: ArchivalPortrait) => (
    <button
      key={portrait.id}
      type="button"
      onClick={() => setSelectedPortrait(portrait)}
      className="group text-left flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 dark:focus-visible:ring-amber-400 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      <div className="relative flex-1 overflow-hidden border border-stone-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 p-1.5 shadow-sm">
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-200 dark:bg-slate-800">
          <ArchivalImage
            src={portrait.src}
            alt={`Portret Mihai Eminescu — ${portrait.city}, ${portrait.year}`}
            fallbackTitle={`${portrait.city}, ${portrait.year}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 right-1.5 p-1 bg-stone-950/65 text-stone-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>
        <div className="pt-2 px-0.5 space-y-1">
          <div className="flex items-baseline justify-between gap-1 text-xs text-stone-900 dark:text-amber-100 font-bold">
            <span className="truncate">{portrait.city}</span>
            <span className="tabular-nums shrink-0">{portrait.year}</span>
          </div>
          <p className="text-[11px] font-medium text-stone-500 dark:text-slate-400 leading-tight">
            {portrait.photographer}
          </p>
          <p className="text-[12px] text-justify text-stone-700 dark:text-slate-300 leading-snug">
            {portrait.caption}
          </p>
        </div>
      </div>
    </button>
  );

  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'poem', label: 'Poemul' },
    { id: 'structura', label: 'Structură' },
    { id: 'analiza', label: 'Analiză' },
    { id: 'dictionar', label: 'Dicționar' },
    { id: 'test', label: 'Teste' },
    { id: 'joaca', label: 'Joacă' },
  ];

  const isProjector = fontScale === 'projector' || isFullscreen;
  const showHeaderNav = activeSection !== 'home' && !isTestRunning;
  const showHeaderSearch = activeSection !== 'test' && !isTestRunning;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-stone-200/90 dark:border-slate-800 bg-[#FAF7F0]/95 dark:bg-[#0B111E]/95 backdrop-blur-sm">
        <div
          className={`${
            isProjector ? 'max-w-none' : 'max-w-7xl'
          } mx-auto px-3 sm:px-6 lg:px-8 min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2`}
        >
          {isTestRunning ? (
            <button
              type="button"
              onClick={() => onAttemptAbandonTest?.()}
              title="Test în desfășurare — folosește «Spre lecții» pentru a renunța"
              className="font-display text-xl sm:text-2xl font-bold italic tracking-tight text-stone-900 dark:text-amber-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <em>Luceafărul</em>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectSection('home')}
              className="font-display text-xl sm:text-2xl font-bold italic tracking-tight text-stone-900 dark:text-amber-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              <em>Luceafărul</em>
            </button>
          )}

          {showHeaderNav && (
            <nav
              aria-label="Navigare principală"
              className="order-3 md:order-none w-full md:w-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:gap-5 lg:gap-6 text-xs sm:text-sm font-medium text-stone-700 dark:text-slate-300"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                const lockedByGame = isGamePlaying && item.id !== 'joaca';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSection(item.id)}
                    title={
                      lockedByGame
                        ? 'Joc în desfășurare — ieșirea va cere confirmare'
                        : undefined
                    }
                    className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 ${
                      isActive
                        ? 'font-bold text-stone-950 dark:text-amber-300 underline underline-offset-4'
                        : lockedByGame
                          ? 'opacity-70 hover:opacity-100 hover:text-stone-950 dark:hover:text-amber-200'
                          : 'hover:text-stone-950 dark:hover:text-amber-200'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Top-right compact icon controls: expandable loupe search, theme, projector */}
          <div className="flex items-center gap-1.5 shrink-0 ml-auto md:ml-0">
            {showHeaderSearch && (
              <SearchBarHome
                onOpenStanza={onOpenStanza}
                onOpenStructureTablou={onOpenStructureTablou}
                onOpenAnalysisTopic={onOpenAnalysisTopic}
                onOpenDictionaryTerm={onOpenDictionaryTerm}
              />
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'Mod luminos' : 'Mod nocturn'}
              aria-label={isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
              className="p-2 border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-amber-300 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-900" />}
            </button>

            <button
              type="button"
              onClick={onToggleProjectorFullscreen}
              title={isProjector ? 'Ieși din modul ecran complet (proiecție)' : 'Afișează pe tot ecranul (proiecție)'}
              aria-label={isProjector ? 'Ieși din modul ecran complet pentru proiecție' : 'Afișează pe tot ecranul pentru proiecție'}
              aria-pressed={isProjector}
              className={`p-2 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                isProjector
                  ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                  : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800'
              }`}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero shown on opening page (home) */}
      {activeSection === 'home' && (
        <section
          id="top"
          className="border-b border-stone-200 dark:border-slate-800 bg-gradient-to-b from-[#FAF7F0] to-[#F4EFE4] dark:from-[#0B111E] dark:to-[#101829] py-8 sm:py-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
              {/* Left pair of authentic author portraits */}
              <div className="order-2 lg:order-1 lg:col-span-3 grid grid-cols-2 gap-3 max-w-sm mx-auto lg:max-w-none w-full items-stretch">
                {leftPortraits.map(renderPortraitCard)}
              </div>

              {/* Centered artistic title + author right-aligned + subtitle centered + signature + buttons */}
              <div className="order-1 lg:order-2 lg:col-span-6 text-center">
                <PoemHeroTitleBlock />

                {/* Primary action buttons */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectSection('poem')}
                    className="px-4 py-2.5 text-sm font-semibold bg-stone-900 dark:bg-amber-500 text-stone-50 dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Poemul
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSection('structura')}
                    className="px-4 py-2.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-stone-900 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Structură
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSection('dictionar')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-stone-900 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    <BookOpen className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                    <span>Dicționar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSection('test')}
                    className="px-4 py-2.5 text-sm font-semibold border border-amber-800/50 dark:border-amber-400/50 bg-amber-900/10 dark:bg-amber-500/15 text-amber-950 dark:text-amber-200 hover:bg-amber-900/20 dark:hover:bg-amber-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Teste
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSection('joaca')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border border-amber-800/50 dark:border-amber-400/50 bg-amber-900/10 dark:bg-amber-500/15 text-amber-950 dark:text-amber-200 hover:bg-amber-900/20 dark:hover:bg-amber-500/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    <Gamepad2 className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                    <span>Joacă</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenRecitation}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-stone-900 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    <Headphones className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                    <span>Audio</span>
                  </button>
                </div>

                {/* Centered Analiză button + 4+4+4 equal compact columns + centered Opinii critice */}
                <div className="mt-5 pt-4 border-t border-stone-300/70 dark:border-slate-700/70">
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => onSelectSection('analiza')}
                      className="px-6 py-2 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-stone-950 dark:text-amber-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                    >
                      Analiză
                    </button>
                  </div>

                  <div className="mt-2.5 grid grid-cols-3 grid-flow-col grid-rows-4 gap-1 sm:gap-1.5 w-fit max-w-full mx-auto">
                    {ANALYSIS_TOPICS.slice(0, 12).map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => onOpenAnalysisTopic(topic.id)}
                        className="inline-flex items-center justify-center w-full px-1.5 sm:px-2.5 py-1 text-[10.5px] sm:text-[12px] leading-tight font-semibold border border-stone-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 text-center whitespace-normal sm:whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                      >
                        {topic.shortTitle}
                      </button>
                    ))}
                  </div>

                  {ANALYSIS_TOPICS[12] && (
                    <div className="mt-1.5 flex justify-center">
                      <button
                        type="button"
                        onClick={() => onOpenAnalysisTopic(ANALYSIS_TOPICS[12].id)}
                        className="inline-flex items-center justify-center px-3 py-1 text-[11px] sm:text-[12px] leading-tight font-semibold border border-stone-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 text-center whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                      >
                        {ANALYSIS_TOPICS[12].shortTitle}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right pair of authentic author portraits */}
              <div className="order-3 lg:order-3 lg:col-span-3 grid grid-cols-2 gap-3 max-w-sm mx-auto lg:max-w-none w-full items-stretch">
                {rightPortraits.map(renderPortraitCard)}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Portrait Lightbox Modal */}
      {selectedPortrait && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portrait-modal-title"
          onClick={() => setSelectedPortrait(null)}
        >
          <div
            className="relative max-w-lg w-full bg-[#FAF7F0] dark:bg-slate-900 border border-stone-300 dark:border-slate-700 p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPortrait(null)}
              aria-label="Închide fereastra"
              className="absolute top-3 right-3 p-2 text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[3/4] max-h-[56vh] mx-auto overflow-hidden border border-stone-300 dark:border-slate-700 bg-stone-100 dark:bg-slate-800">
              <ArchivalImage
                src={selectedPortrait.src}
                alt={`Portret Mihai Eminescu — ${selectedPortrait.city}, ${selectedPortrait.year}`}
                fallbackTitle={`${selectedPortrait.city}, ${selectedPortrait.year}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 id="portrait-modal-title" className="text-lg font-bold text-stone-900 dark:text-amber-50">
                  {selectedPortrait.city}, {selectedPortrait.year}
                </h3>
                <span className="text-sm text-stone-500 dark:text-slate-400">{selectedPortrait.photographer}</span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-justify text-stone-700 dark:text-slate-300">
                {selectedPortrait.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
