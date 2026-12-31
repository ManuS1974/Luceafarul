import React, { useState } from 'react';
import { BookOpen, Download, Headphones, Maximize2, Minimize2, Monitor, Moon, Sun, X } from 'lucide-react';
import {
  ArchivalImage,
  ArchivalPortrait,
  EMINESCU_PORTRAITS,
  EminescuSignatureSvg,
  MoonAndStarSvg,
} from './RomanticMotifs';
import { SearchBarHome } from './SearchBarHome';
import { FontScale } from './PoemSection';

export type ActiveSection = 'home' | 'poem' | 'structura' | 'analiza' | 'dictionar' | 'test';

interface HeroFramingHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  fontScale: FontScale;
  isFullscreen: boolean;
  onToggleProjectorFullscreen: () => void;
  activeSection: ActiveSection;
  onSelectSection: (section: ActiveSection) => void;
  onOpenRecitation: () => void;
  onOpenStanza: (stanzaNumber: number) => void;
  onOpenStructureTablou: (tablouId: number) => void;
  onOpenAnalysisTopic: (topicId: string) => void;
  onOpenDictionaryTerm: (anchorId: string) => void;
  showEditorExport?: boolean;
  isExportingZip?: boolean;
  exportError?: string;
  onExportGitHubZip?: () => void;
}

export const HeroFramingHeader: React.FC<HeroFramingHeaderProps> = ({
  isDark,
  onToggleTheme,
  fontScale,
  isFullscreen,
  onToggleProjectorFullscreen,
  activeSection,
  onSelectSection,
  onOpenRecitation,
  onOpenStanza,
  onOpenStructureTablou,
  onOpenAnalysisTopic,
  onOpenDictionaryTerm,
  showEditorExport = false,
  isExportingZip = false,
  exportError = '',
  onExportGitHubZip,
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
  ];

  const isProjector = fontScale === 'projector' || isFullscreen;

  const renderEditorExportButton = () => {
    if (!showEditorExport || !onExportGitHubZip) return null;
    return (
      <div className="flex flex-col md:flex-row items-center md:justify-end gap-1.5">
        {exportError && (
          <span className="text-[11px] text-red-700 dark:text-rose-400 text-center md:text-right">
            {exportError}
          </span>
        )}
        <button
          type="button"
          onClick={onExportGitHubZip}
          disabled={isExportingZip}
          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 text-xs font-semibold border border-stone-400 dark:border-slate-600 bg-white dark:bg-slate-900 text-stone-800 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{isExportingZip ? 'Se pregătește...' : 'Actualizare GitHub (ZIP)'}</span>
        </button>
      </div>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-stone-200/90 dark:border-slate-800 bg-[#FAF7F0]/95 dark:bg-[#0B111E]/95 backdrop-blur-sm">
        <div className={`${isProjector ? 'max-w-none' : 'max-w-7xl'} mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3 md:gap-6`}>
          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="font-display text-xl sm:text-2xl font-bold italic tracking-tight text-stone-900 dark:text-amber-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
          >
            Luceafărul
          </button>

          <nav aria-label="Navigare principală" className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-stone-700 dark:text-slate-300">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-4 ${
                    isActive
                      ? 'font-bold text-stone-950 dark:text-amber-300 underline underline-offset-4'
                      : 'hover:text-stone-950 dark:hover:text-amber-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Icon-only theme & fullscreen projector controls at top-right */}
          <div className="flex items-center gap-1.5 shrink-0">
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

        {/* Centered search bar on ALL pages except Teste, with editor-only GitHub ZIP button on the same row */}
        {activeSection !== 'test' && (
          <div className="border-t border-stone-200/70 dark:border-slate-800/80 bg-[#F4EFE4]/85 dark:bg-[#0E1525]/90 px-4 py-2">
            <div className={`${isProjector ? 'max-w-none' : 'max-w-7xl'} mx-auto flex flex-col gap-2`}>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_minmax(0,28rem)_1fr] items-center gap-2">
                <div className="hidden md:block" aria-hidden="true" />
                <SearchBarHome
                  compact
                  onOpenStanza={onOpenStanza}
                  onOpenStructureTablou={onOpenStructureTablou}
                  onOpenAnalysisTopic={onOpenAnalysisTopic}
                  onOpenDictionaryTerm={onOpenDictionaryTerm}
                />
                <div className="flex justify-center md:justify-end">
                  {renderEditorExportButton()}
                </div>
              </div>
              {activeSection !== 'home' && (
                <div className="flex md:hidden flex-wrap items-center justify-center gap-1.5">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectSection(item.id)}
                      className={`px-2.5 py-1 text-xs font-semibold border cursor-pointer whitespace-nowrap shrink-0 ${
                        activeSection === item.id
                          ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                          : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* On Teste page: search bar is hidden, show editor export button + mobile nav when applicable */}
        {activeSection === 'test' && (
          <div className={`${showEditorExport ? '' : 'md:hidden '}border-t border-stone-200/70 dark:border-slate-800/80 bg-[#F4EFE4]/85 dark:bg-[#0E1525]/90 px-4 py-2`}>
            <div className={`${isProjector ? 'max-w-none' : 'max-w-7xl'} mx-auto flex flex-col md:flex-row items-center md:justify-end gap-2`}>
              <div className="flex md:hidden flex-wrap items-center justify-center gap-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSection(item.id)}
                    className={`px-2.5 py-1 text-xs font-semibold border cursor-pointer whitespace-nowrap shrink-0 ${
                      activeSection === item.id
                        ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                        : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {renderEditorExportButton()}
            </div>
          </div>
        )}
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
              <div className="order-1 lg:order-2 lg:col-span-6 text-center px-2 sm:px-4 py-1">
                <div className="flex items-center justify-center gap-3 text-amber-800 dark:text-amber-400 mb-2">
                  <span className="h-px w-10 sm:w-14 bg-amber-800/40 dark:bg-amber-400/40" />
                  <MoonAndStarSvg className="w-8 h-8" />
                  <span className="h-px w-10 sm:w-14 bg-amber-800/40 dark:bg-amber-400/40" />
                </div>

                <div className="w-full max-w-[30rem] mx-auto">
                  <h1
                    className="font-display italic font-bold text-stone-950 dark:text-amber-50 leading-none tracking-[0.02em] px-2 drop-shadow-[0_1px_0_rgba(146,64,14,0.16)]"
                    style={{ fontSize: 'clamp(3.2rem, 6.4vw, 5.25rem)', textWrap: 'balance' }}
                  >
                    Luceafărul
                  </h1>
                  <p className="mt-1.5 pr-1 sm:pr-0 font-display italic font-semibold text-xl sm:text-2xl text-amber-900 dark:text-amber-300 text-right">
                    M. Eminescu
                  </p>
                </div>

                <p className="mt-2 inline-flex items-center justify-center gap-2 sm:gap-2.5 text-[15px] sm:text-base text-stone-800 dark:text-slate-200 font-medium text-center">
                  <svg
                    className="w-4 h-4 text-amber-500 dark:text-amber-300 shrink-0 sparkle-star drop-shadow-[0_0_5px_rgba(245,158,11,0.7)]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 1.5l2.1 7.2L21.5 11l-7.4 2.3L12 20.5l-2.1-7.2L2.5 11l7.4-2.3L12 1.5z" />
                  </svg>
                  <span>text poetic, romantic, per. junimistă: 1883</span>
                  <svg
                    className="w-4 h-4 text-amber-500 dark:text-amber-300 shrink-0 sparkle-star sparkle-star-delay drop-shadow-[0_0_5px_rgba(245,158,11,0.7)]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 1.5l2.1 7.2L21.5 11l-7.4 2.3L12 20.5l-2.1-7.2L2.5 11l7.4-2.3L12 1.5z" />
                  </svg>
                </p>

                <div className="mt-3.5 flex flex-col items-center justify-center">
                  <EminescuSignatureSvg className="h-14 sm:h-16 w-auto" />
                </div>

                {/* Main action buttons */}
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
                    onClick={() => onSelectSection('analiza')}
                    className="px-4 py-2.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-stone-900 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Analiză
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
                    onClick={onOpenRecitation}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-stone-300 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-stone-900 dark:text-amber-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    <Headphones className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                    <span>Audio</span>
                  </button>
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
