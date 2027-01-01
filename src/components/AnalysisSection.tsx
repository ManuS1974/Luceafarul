import React from 'react';
import {
  ANALYSIS_TOPICS,
  ARGUMENTE_ROMANTISM,
  FIGURI_DE_STIL,
  GENEZA_DATA,
  INCHEIERE_DATA,
  LIRISMUL_DATA,
  MOTIVE_LITERARE,
  OPINII_CRITICE_DATA,
  OPOZITIE_SIMETRIE_DATA,
  ROMANTISM_TEORIE,
  TEMA_DATA,
  TITLUL_DATA,
  TRADUCERI_DATA,
} from '../data/analysisData';
import { renderHighlightedText } from '../utils/highlightMatch';
import {
  AngelAndDemonEmblemSvg,
  ARCHIVAL_PLATES,
  ArchivalImage,
  EminescuSignatureSvg,
  LindenBranchSvg,
  MoonAndStarSvg,
} from './RomanticMotifs';
import { FontScale } from './PoemSection';
import { GenezaSubTab } from '../types/navigation';

interface AnalysisSectionProps {
  fontScale: FontScale;
  activeTopicId: string;
  onSelectTopicId: (id: string) => void;
  genezaSubTab: GenezaSubTab;
  onSelectGenezaSubTab: (tab: GenezaSubTab) => void;
  onOpenPoem: () => void;
  highlightedAnchorId?: string | null;
  highlightedTerm?: string | null;
}

const HIGHLIGHT_ANCHOR_CLASS =
  'border-l-4 border-l-amber-700 dark:border-l-amber-400 bg-amber-100/75 dark:bg-amber-900/35 ring-1 ring-amber-700/60 dark:ring-amber-400/60';

export const AnalysisSection: React.FC<AnalysisSectionProps> = ({
  fontScale,
  activeTopicId,
  onSelectTopicId,
  genezaSubTab,
  onSelectGenezaSubTab: setGenezaSubTab,
  onOpenPoem,
  highlightedAnchorId = null,
  highlightedTerm = null,
}) => {
  const proseSize = fontScale === 'projector' ? 'text-[17px]' : 'text-[15px]';

  const shouldRenderTopic = (id: string) => activeTopicId === id;
  const topicMeta = (id: string) =>
    ANALYSIS_TOPICS.find((t) => t.id === id) ?? ANALYSIS_TOPICS[0];

  const isHl = (id: string) => highlightedAnchorId === id;
  const hlText = (text: string, anchorId: string) =>
    renderHighlightedText(text, isHl(anchorId) ? highlightedTerm : null);

  const handleTopicClick = (id: string) => {
    onSelectTopicId(id);
    requestAnimationFrame(() => {
      document
        .getElementById('analiza-continut')
        ?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const handleGenezaTabClick = (tab: GenezaSubTab) => {
    setGenezaSubTab(tab);
    requestAnimationFrame(() => {
      document
        .getElementById('analiza-geneza-continut')
        ?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  };

  const renderMarginalPlateForTopic = (id: string) => {
    switch (id) {
      case 'geneza-variante':
      case 'introducere':
      case 'traduceri':
        return (
          <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-3">
            <div className="aspect-[4/3] overflow-hidden">
              <ArchivalImage
                src={ARCHIVAL_PLATES.manuscript.src}
                alt={ARCHIVAL_PLATES.manuscript.title}
                fallbackTitle="Manuscris „Luceafărul”"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        );
      case 'curent-teorie':
      case 'argumente-romantism':
      case 'opozitie-simetrie':
        return (
          <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-5 flex items-center justify-center">
            <AngelAndDemonEmblemSvg className="w-28 h-20 mx-auto text-amber-900/80 dark:text-amber-300/80" />
          </div>
        );
      case 'tema-idei':
      case 'titlul':
      case 'lirismul':
      case 'opinii-critice':
        return (
          <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-6 flex items-center justify-center">
            <EminescuSignatureSvg className="h-20 w-auto mx-auto" />
          </div>
        );
      case 'figuri-stil':
      case 'motive-literare':
        return (
          <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-5 flex flex-col items-center justify-center gap-4">
            <LindenBranchSvg className="w-24 h-24 mx-auto text-amber-900/80 dark:text-amber-300/80" />
            <MoonAndStarSvg className="w-14 h-14 mx-auto text-indigo-900/80 dark:text-amber-300/80" />
          </div>
        );
      default:
        return (
          <div className="border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/70 p-3">
            <div className="aspect-[16/9] overflow-hidden">
              <ArchivalImage
                src={ARCHIVAL_PLATES.nocturnalLake.src}
                alt={ARCHIVAL_PLATES.nocturnalLake.title}
                fallbackTitle="Nocturn romantic"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="analiza"
      className="py-10 sm:py-14 border-b border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-[#0B111E]"
    >
      <div
        className={`${
          fontScale === 'projector' ? 'max-w-none' : 'max-w-7xl'
        } mx-auto px-2 sm:px-6 lg:px-8`}
      >
        {/* Section Heading */}
        <div className="pb-4 border-b border-stone-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            Analiza poemului „Luceafărul”
          </h2>
        </div>

        {/* Centered Poem Text Button */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onOpenPoem}
            className="inline-flex items-center justify-center px-5 py-1 text-[12.5px] leading-tight font-semibold border border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
          >
            Textul poemului (I–V)
          </button>
        </div>

        {/* Subordinate Topic Buttons — 4+4+4 Equal Close Columns + Centered 13th */}
        <div role="tablist" aria-label="Subpunctele analizei" className="mt-2.5">
          <div className="grid grid-cols-3 grid-flow-col grid-rows-4 gap-1 sm:gap-1.5 w-fit max-w-full mx-auto">
            {ANALYSIS_TOPICS.slice(0, 12).map((topic) => {
              const active = activeTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTopicClick(topic.id)}
                  className={`inline-flex items-center justify-center w-full px-1.5 sm:px-2.5 py-1 text-[10.5px] sm:text-[12px] leading-tight font-semibold border text-center whitespace-normal sm:whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                    active
                      ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                      : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {topic.shortTitle}
                </button>
              );
            })}
          </div>

          {ANALYSIS_TOPICS[12] && (
            <div className="mt-1.5 flex justify-center">
              <button
                type="button"
                role="tab"
                aria-selected={activeTopicId === ANALYSIS_TOPICS[12].id}
                onClick={() => handleTopicClick(ANALYSIS_TOPICS[12].id)}
                className={`inline-flex items-center justify-center px-3 py-1 text-[11px] sm:text-[12px] leading-tight font-semibold border text-center whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                  activeTopicId === ANALYSIS_TOPICS[12].id
                    ? 'border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950'
                    : 'border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800'
                }`}
              >
                {ANALYSIS_TOPICS[12].shortTitle}
              </button>
            </div>
          )}
        </div>

        {/* Active Topic Panels */}
        <div id="analiza-continut" className="mt-7 space-y-8 scroll-mt-20">
          {/* INTRODUCERE */}
          {shouldRenderTopic('introducere') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-4">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('introducere').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('introducere').fullTitle}
                  </h3>
                </div>
                <div className="space-y-0">
                  <p
                    id="analiza-introducere-p1"
                    className={`scroll-mt-24 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize} ${
                      isHl('analiza-introducere-p1') ? `p-2 -mx-2 ${HIGHLIGHT_ANCHOR_CLASS}` : ''
                    }`}
                  >
                    {hlText(
                      'Mihai Eminescu aparține, prin activitatea sa literară, epocii marilor clasici (junimiste), fiind un admirator sincer al folclorului românesc și un creator dotat cu un geniu incontestabil și cu o mare capacitate de integrare a culturii universale.',
                      'analiza-introducere-p1'
                    )}
                  </p>
                  <p
                    id="analiza-introducere-p2"
                    className={`scroll-mt-24 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize} ${
                      isHl('analiza-introducere-p2') ? `p-2 -mx-2 ${HIGHLIGHT_ANCHOR_CLASS}` : ''
                    }`}
                  >
                    <em>Luceafărul</em> este un poem lirico-filosofic, de factură romantică, ce
                    realizează o sinteză originală între tradițiile populare și cele culte,
                    depășindu-le pe amândouă.
                  </p>
                  <p
                    id="analiza-introducere-p3"
                    className={`scroll-mt-24 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize} ${
                      isHl('analiza-introducere-p3') ? `p-2 -mx-2 ${HIGHLIGHT_ANCHOR_CLASS}` : ''
                    }`}
                  >
                    {hlText(
                      'Poezia a fost citită mai întâi la ședințele cenaclului ',
                      'analiza-introducere-p3'
                    )}
                    <em>Junimea</em>
                    {hlText(
                      ' și publicată în anul 1883, la Viena, Iași și București. Ulterior, a fost preluată de Titu Maiorescu – care i-a adus ușoare modificări – în singurul volum antum al poetului, intitulat ',
                      'analiza-introducere-p3'
                    )}
                    <em>Poesii</em>.
                  </p>
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('introducere')}
              </aside>
            </article>
          )}

          {/* GENEZA & VARIANTE */}
          {shouldRenderTopic('geneza-variante') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('geneza-variante').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('geneza-variante').fullTitle}
                  </h3>
                </div>

                <div
                  className="flex flex-wrap items-center justify-center gap-1.5"
                  role="group"
                  aria-label="Subdiviziuni geneză și ediții"
                >
                  {[
                    { id: 'variante-trei' as GenezaSubTab, label: 'Sursa & cele 3 variante' },
                    {
                      id: 'perpessicius' as GenezaSubTab,
                      label: 'Variantele Perpessicius (1873–1883)',
                    },
                    { id: 'diferente' as GenezaSubTab, label: 'Diferențe cantitative & ideatice' },
                    {
                      id: 'maiorescu' as GenezaSubTab,
                      label: 'Stabilirea celor 98 catrene & T. Maiorescu',
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleGenezaTabClick(tab.id)}
                      className={`inline-flex items-center justify-center px-2.5 py-1 text-[12.5px] leading-tight font-semibold border text-center max-w-full whitespace-normal transition-colors cursor-pointer ${
                        genezaSubTab === tab.id
                          ? 'border-amber-800 dark:border-amber-400 bg-amber-900/10 dark:bg-amber-400/15 text-amber-950 dark:text-amber-200'
                          : 'border-stone-200 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900 text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div id="analiza-geneza-continut" className="scroll-mt-24">
                  {genezaSubTab === 'variante-trei' && (
                    <div className="space-y-4">
                      <div
                        id="analiza-geneza-surse"
                        className={`scroll-mt-24 p-4 bg-[#FAF7F0] dark:bg-slate-900/60 border border-stone-200 dark:border-slate-800 space-y-0 ${
                          isHl('analiza-geneza-surse') ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <p
                          className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          <strong className="font-semibold text-stone-950 dark:text-amber-100">
                            {GENEZA_DATA.sursaInspiratie.label}:{' '}
                          </strong>
                          {hlText(GENEZA_DATA.sursaInspiratie.text, 'analiza-geneza-surse')}
                        </p>
                        <p
                          className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          <strong className="font-semibold text-stone-950 dark:text-amber-100">
                            {GENEZA_DATA.textIntermediar.label}:{' '}
                          </strong>
                          {hlText(GENEZA_DATA.textIntermediar.text, 'analiza-geneza-surse')}
                        </p>
                      </div>

                      <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                        Asemănări și deosebiri între cele trei variante
                      </h4>
                      <div className="space-y-3">
                        {GENEZA_DATA.treiVariante.map((v, i) => {
                          const anchorId = `analiza-geneza-varianta-${i}`;
                          return (
                            <div
                              key={i}
                              id={anchorId}
                              className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 ${
                                isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                              }`}
                            >
                              <h5
                                className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}
                              >
                                {hlText(v.title, anchorId)}
                              </h5>
                              <p
                                className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-700 dark:text-slate-300 ${proseSize}`}
                              >
                                {hlText(v.detail, anchorId)}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {genezaSubTab === 'perpessicius' && (
                    <div className="space-y-4 pt-2">
                      <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                        Variantele poemului (Perpessicius și Petru Creția)
                      </h4>
                      <p
                        className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                      >
                        {GENEZA_DATA.perpessiciusVariante.intro}
                      </p>
                      <p
                        className={`p-3.5 text-justify indent-7 sm:indent-8 bg-[#FAF7F0] dark:bg-slate-900/60 border border-stone-200 dark:border-slate-800 text-stone-800 dark:text-slate-200 ${proseSize}`}
                      >
                        {GENEZA_DATA.perpessiciusVariante.preliminara}
                      </p>
                      <div className="border border-stone-200 dark:border-slate-800 divide-y divide-stone-200 dark:divide-slate-800">
                        {GENEZA_DATA.perpessiciusVariante.cinciVariante.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                          >
                            <span className="tabular-nums text-sm font-semibold text-amber-900 dark:text-amber-300 sm:w-48 shrink-0">
                              {idx + 1}. {item.period}
                            </span>
                            <span className={`text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                              {item.desc}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p
                        className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-700 dark:text-slate-300 ${proseSize}`}
                      >
                        {GENEZA_DATA.perpessiciusVariante.alteAparitii}
                      </p>
                    </div>
                  )}

                  {genezaSubTab === 'diferente' && (
                    <div className="space-y-5 pt-2">
                      <div>
                        <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100 mb-2.5">
                          Aspecte cantitative și prozodice
                        </h4>
                        <ul
                          className={`list-disc pl-5 space-y-2 text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {GENEZA_DATA.diferenteCantitative.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100 mb-2.5">
                          Mutații ideatice
                        </h4>
                        <div className="space-y-3">
                          {GENEZA_DATA.diferenteIdeatice.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/40"
                            >
                              <p
                                className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}
                              >
                                {item.label}
                              </p>
                              <p
                                className={`mt-1 text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}
                              >
                                {item.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {genezaSubTab === 'maiorescu' && (
                    <div className="space-y-5 pt-2">
                      <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                        Cum s-a stabilit varianta didactică (98 de catrene) și cine a decis?
                      </h4>
                      <div className="space-y-3">
                        {GENEZA_DATA.stabilireaVariantei.steps.map((s, idx) => {
                          const anchorId = `analiza-maiorescu-step-${idx}`;
                          return (
                            <div
                              key={idx}
                              id={anchorId}
                              className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                                isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                              }`}
                            >
                              <h5
                                className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}
                              >
                                {hlText(s.title, anchorId)}
                              </h5>
                              <p
                                className={`mt-1 text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}
                              >
                                {hlText(s.text, anchorId)}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100 pt-2">
                        Intervenția lui Titu Maiorescu (comparație textuală)
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900/80">
                          <p className="text-sm font-semibold text-stone-600 dark:text-slate-400 mb-2">
                            Forma M. Eminescu (Almanah / Convorbiri literare)
                          </p>
                          <div
                            className={`italic text-stone-950 dark:text-amber-100 space-y-0.5 ${proseSize}`}
                          >
                            {GENEZA_DATA.stabilireaVariantei.originalStanza.map((line, i) => (
                              <p key={i}>{line}</p>
                            ))}
                          </div>
                        </div>
                        <div className="p-4 border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900/40">
                          <p className="text-sm font-semibold text-stone-600 dark:text-slate-400 mb-2">
                            Versiunea Titu Maiorescu (Poesii, 1883/1884)
                          </p>
                          <div
                            className={`italic text-stone-950 dark:text-slate-200 space-y-0.5 ${proseSize}`}
                          >
                            {GENEZA_DATA.stabilireaVariantei.maiorescuStanza.map((line, i) => (
                              <p key={i}>{line}</p>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h5 className={`font-semibold text-stone-900 dark:text-amber-200 ${proseSize}`}>
                          Ce s-a schimbat concret în această strofă:
                        </h5>
                        {GENEZA_DATA.stabilireaVariantei.schimbariConcrete.map((sc, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 border border-stone-200 dark:border-slate-800"
                          >
                            <p
                              className={`font-semibold text-stone-950 dark:text-amber-100 ${proseSize}`}
                            >
                              {sc.title}
                            </p>
                            <p
                              className={`mt-1 text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-300 leading-[1.65] ${proseSize}`}
                            >
                              {sc.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col gap-5">
                {renderMarginalPlateForTopic('geneza-variante')}
                <div
                  className={`p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/60 space-y-2 text-stone-700 dark:text-slate-300 ${proseSize}`}
                >
                  <p className="font-semibold text-stone-950 dark:text-amber-100">
                    Repere cronologice
                  </p>
                  <p className="tabular-nums">1861 · R. Kunisch publică basmul la Berlin</p>
                  <p className="tabular-nums">1873–1875 · „Fata-n grădina de aur”</p>
                  <p className="tabular-nums">1880–1882 · 4 variante succesive (115 → 105 str.)</p>
                  <p className="tabular-nums">Apr. 1883 · Forma definitivă (98 catrene)</p>
                  <p className="tabular-nums">1939–1943 · Restabilirea Perpessicius</p>
                </div>
              </aside>
            </article>
          )}

          {/* ROMANTISM-TEORIE */}
          {shouldRenderTopic('curent-teorie') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('curent-teorie').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('curent-teorie').fullTitle}
                  </h3>
                </div>
                <p
                  className={`font-medium text-justify indent-7 sm:indent-8 text-stone-900 dark:text-amber-100 ${proseSize}`}
                >
                  {ROMANTISM_TEORIE.definitie}
                </p>
                <div className="space-y-4">
                  {ROMANTISM_TEORIE.aspecte.map((asp, idx) => {
                    const anchorId = `analiza-curent-teorie-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                          {hlText(asp.title, anchorId)}
                        </h4>
                        <p
                          className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(asp.text, anchorId)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('curent-teorie')}
              </aside>
            </article>
          )}

          {/* INCADRAREA IN CRT LIT */}
          {shouldRenderTopic('argumente-romantism') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-6">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('argumente-romantism').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('argumente-romantism').fullTitle}
                  </h3>
                </div>
                {ARGUMENTE_ROMANTISM.map((arg, idx) => {
                  const anchorId = `analiza-argumente-romantism-${idx}`;
                  return (
                    <div
                      key={idx}
                      id={anchorId}
                      className={`scroll-mt-24 space-y-3.5 pb-5 border-b border-stone-200 dark:border-slate-800 last:border-b-0 last:pb-0 ${
                        isHl(anchorId) ? `p-3 ${HIGHLIGHT_ANCHOR_CLASS}` : ''
                      }`}
                    >
                      <p className="text-sm font-semibold text-amber-900 dark:text-amber-300">
                        {arg.number}
                      </p>
                      <h4 className="text-lg font-bold text-stone-950 dark:text-amber-50">
                        {hlText(arg.title, anchorId)}
                      </h4>
                      <div className="space-y-3">
                        {arg.items.map((item, j) => (
                          <div
                            key={j}
                            className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 space-y-2"
                          >
                            <p
                              className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}
                            >
                              {hlText(item.actor, anchorId)}
                            </p>
                            <p
                              className={`text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}
                            >
                              {hlText(item.text, anchorId)}
                            </p>
                            <blockquote
                              className={`italic text-stone-900 dark:text-amber-100 pt-1 ${proseSize}`}
                            >
                              {item.quote}
                            </blockquote>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('argumente-romantism')}
              </aside>
            </article>
          )}

          {/* TEMA */}
          {shouldRenderTopic('tema-idei') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-6">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('tema-idei').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('tema-idei').fullTitle}
                  </h3>
                </div>

                <div
                  id="analiza-tema-box"
                  className={`scroll-mt-24 p-4 bg-[#FAF7F0] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-800 space-y-0 ${
                    isHl('analiza-tema-box') ? HIGHLIGHT_ANCHOR_CLASS : ''
                  }`}
                >
                  <p
                    className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                  >
                    {hlText(TEMA_DATA.marturisire, 'analiza-tema-box')}
                  </p>
                  <p
                    className={`font-semibold leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-950 dark:text-amber-100 ${proseSize}`}
                  >
                    {hlText(TEMA_DATA.enuntTema, 'analiza-tema-box')}
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                    Două idei poetice comentate care susțin tema
                  </h4>
                  {TEMA_DATA.ideiPoetice.map((ideea, idx) => {
                    const anchorId = `analiza-tema-idee-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 space-y-2 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline gap-2 text-sm text-stone-500 dark:text-slate-400">
                          <span className="font-semibold text-amber-900 dark:text-amber-300">
                            {ideea.nr}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{ideea.context}</span>
                        </div>
                        <p
                          className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(ideea.text, anchorId)}
                        </p>
                        <blockquote
                          className={`italic text-stone-950 dark:text-amber-100 pt-1 ${proseSize}`}
                        >
                          {ideea.quote}
                        </blockquote>
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('tema-idei')}
              </aside>
            </article>
          )}

          {/* TITLUL */}
          {shouldRenderTopic('titlul') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('titlul').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('titlul').fullTitle}
                  </h3>
                </div>
                <p
                  className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                >
                  {TITLUL_DATA.intro}
                </p>
                <div className="space-y-3.5">
                  {TITLUL_DATA.dimensiuni.map((dim, idx) => {
                    const anchorId = `analiza-titlul-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                          {hlText(dim.title, anchorId)}
                        </h4>
                        <p
                          className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(dim.text, anchorId)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('titlul')}
              </aside>
            </article>
          )}

          {/* LIRISMUL */}
          {shouldRenderTopic('lirismul') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('lirismul').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('lirismul').fullTitle}
                  </h3>
                </div>
                <blockquote
                  className={`py-4 border-y border-stone-200 dark:border-slate-800 italic leading-[1.65] text-justify text-stone-900 dark:text-amber-100 ${proseSize}`}
                >
                  {LIRISMUL_DATA.citatCritici}
                </blockquote>
                <p
                  id="analiza-lirismul-explicatie"
                  className={`scroll-mt-24 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize} ${
                    isHl('analiza-lirismul-explicatie') ? `p-3 ${HIGHLIGHT_ANCHOR_CLASS}` : ''
                  }`}
                >
                  {hlText(LIRISMUL_DATA.explicatieCritici, 'analiza-lirismul-explicatie')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {LIRISMUL_DATA.puncte.map((pct, idx) => (
                    <div
                      key={idx}
                      className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50"
                    >
                      <h4 className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>
                        {pct.title}
                      </h4>
                      <p
                        className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                      >
                        {pct.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('lirismul')}
              </aside>
            </article>
          )}

          {/* REL. OPOZ & SIMETRIE */}
          {shouldRenderTopic('opozitie-simetrie') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('opozitie-simetrie').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('opozitie-simetrie').fullTitle}
                  </h3>
                </div>
                <p
                  className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                >
                  {OPOZITIE_SIMETRIE_DATA.intro}
                </p>
                <div className="space-y-3.5">
                  {OPOZITIE_SIMETRIE_DATA.axe.map((ax, idx) => {
                    const anchorId = `analiza-opozitie-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                          {hlText(ax.title, anchorId)}
                        </h4>
                        <p
                          className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(ax.text, anchorId)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('opozitie-simetrie')}
              </aside>
            </article>
          )}

          {/* FIGURI DE STIL */}
          {shouldRenderTopic('figuri-stil') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('figuri-stil').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('figuri-stil').fullTitle}
                  </h3>
                </div>
                <div className="space-y-3.5">
                  {FIGURI_DE_STIL.map((fig, idx) => {
                    const anchorId = `analiza-figuri-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                          {hlText(fig.figura, anchorId)}
                        </h4>
                        <p
                          className={`mt-1 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(fig.explicatie, anchorId)}
                        </p>
                        {fig.subpuncte.length > 0 && (
                          <ul
                            className={`mt-2 list-disc pl-5 space-y-1 text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}
                          >
                            {fig.subpuncte.map((sub, sIdx) => (
                              <li key={sIdx}>{hlText(sub, anchorId)}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('figuri-stil')}
              </aside>
            </article>
          )}

          {/* MOTIVE LITERARE */}
          {shouldRenderTopic('motive-literare') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('motive-literare').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('motive-literare').fullTitle}
                  </h3>
                </div>
                <div className="divide-y divide-stone-200 dark:divide-slate-800 border border-stone-200 dark:border-slate-800">
                  {MOTIVE_LITERARE.map((item, idx) => {
                    const anchorId = `analiza-motiv-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 space-y-1.5 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <h4
                          className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}
                        >
                          {hlText(item.motiv, anchorId)}
                        </h4>
                        <p
                          className={`italic text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}
                        >
                          {item.citat}
                        </p>
                        {item.interpretare && (
                          <p
                            className={`pt-1 text-justify indent-7 sm:indent-8 text-stone-700 dark:text-slate-300 leading-[1.65] ${proseSize}`}
                          >
                            {hlText(item.interpretare, anchorId)}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('motive-literare')}
              </aside>
            </article>
          )}

          {/* VALOARE & VIZIUNE */}
          {shouldRenderTopic('incheiere-viziune') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('incheiere-viziune').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('incheiere-viziune').fullTitle}
                  </h3>
                </div>

                <div
                  id="analiza-incheiere-valoare"
                  className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                    isHl('analiza-incheiere-valoare') ? HIGHLIGHT_ANCHOR_CLASS : ''
                  }`}
                >
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                    Valoarea operei
                  </h4>
                  <p
                    className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                  >
                    {hlText(INCHEIERE_DATA.valoare, 'analiza-incheiere-valoare')}
                  </p>
                </div>

                <div
                  id="analiza-incheiere-filosofica"
                  className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 ${
                    isHl('analiza-incheiere-filosofica') ? HIGHLIGHT_ANCHOR_CLASS : ''
                  }`}
                >
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                    Viziunea filosofică (stoicismul și influența schopenhaueriană)
                  </h4>
                  <p
                    className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                  >
                    {hlText(INCHEIERE_DATA.viziuneFilosofica, 'analiza-incheiere-filosofica')}
                  </p>
                </div>

                <div
                  id="analiza-incheiere-mesaj"
                  className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 ${
                    isHl('analiza-incheiere-mesaj') ? HIGHLIGHT_ANCHOR_CLASS : ''
                  }`}
                >
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200 mb-1.5">
                    Mesajul de adâncime
                  </h4>
                  <div className="space-y-0">
                    {INCHEIERE_DATA.mesajAdancime.map((msg, idx) => (
                      <p
                        key={idx}
                        className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                      >
                        {hlText(msg, 'analiza-incheiere-mesaj')}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('incheiere-viziune')}
              </aside>
            </article>
          )}

          {/* TRADUCERI */}
          {shouldRenderTopic('traduceri') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-5">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('traduceri').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('traduceri').fullTitle}
                  </h3>
                </div>

                <p
                  className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                >
                  {TRADUCERI_DATA.introducere}
                </p>

                <div
                  id="analiza-traduceri-dificultati"
                  className={`scroll-mt-24 p-4 bg-[#FAF7F0] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-800 ${
                    isHl('analiza-traduceri-dificultati') ? HIGHLIGHT_ANCHOR_CLASS : ''
                  }`}
                >
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200 mb-1">
                    Dificultăți ale transpunerii în limbi străine
                  </h4>
                  <p
                    className={`leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                  >
                    {hlText(TRADUCERI_DATA.dificultati, 'analiza-traduceri-dificultati')}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {TRADUCERI_DATA.limbi.map((tr, idx) => {
                    const anchorId = `analiza-traduceri-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/60 dark:bg-slate-900/40 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                          {hlText(tr.limba, anchorId)}
                        </h4>
                        <p
                          className={`mt-1.5 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(tr.detalii, anchorId)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('traduceri')}
              </aside>
            </article>
          )}

          {/* OPINII CRITICE */}
          {shouldRenderTopic('opinii-critice') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-6">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">
                    {topicMeta('opinii-critice').subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {topicMeta('opinii-critice').fullTitle}
                  </h3>
                </div>

                <p
                  id="analiza-opinii-intro"
                  className={`scroll-mt-24 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize} ${
                    isHl('analiza-opinii-intro') ? `p-3 ${HIGHLIGHT_ANCHOR_CLASS}` : ''
                  }`}
                >
                  {hlText(OPINII_CRITICE_DATA.introducere, 'analiza-opinii-intro')}
                </p>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-100 border-b border-stone-200 dark:border-slate-800 pb-2">
                    Critica clasică
                  </h4>
                  {OPINII_CRITICE_DATA.criticiVechi.map((cr, idx) => {
                    const anchorId = `analiza-opinii-vechi-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 space-y-1.5 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                            {hlText(cr.autor, anchorId)}
                          </h5>
                          <span className="text-sm text-stone-500 dark:text-slate-400">
                            {cr.perspectiva}
                          </span>
                        </div>
                        <p className={`italic font-medium text-amber-900 dark:text-amber-300/90 ${proseSize}`}>
                          {cr.opera}
                        </p>
                        <p
                          className={`pt-1 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(cr.comentariu, anchorId)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-4 pt-2">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-100 border-b border-stone-200 dark:border-slate-800 pb-2">
                    Perspective moderne
                  </h4>
                  {OPINII_CRITICE_DATA.criticiModerne.map((cr, idx) => {
                    const anchorId = `analiza-opinii-moderne-${idx}`;
                    return (
                      <div
                        key={idx}
                        id={anchorId}
                        className={`scroll-mt-24 p-4 border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 space-y-1.5 ${
                          isHl(anchorId) ? HIGHLIGHT_ANCHOR_CLASS : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                            {hlText(cr.autor, anchorId)}
                          </h5>
                          <span className="text-sm text-stone-500 dark:text-slate-400">
                            {cr.perspectiva}
                          </span>
                        </div>
                        <p className={`italic font-medium text-amber-900 dark:text-amber-300/90 ${proseSize}`}>
                          {cr.opera}
                        </p>
                        <p
                          className={`pt-1 leading-[1.65] text-justify indent-7 sm:indent-8 text-stone-800 dark:text-slate-200 ${proseSize}`}
                        >
                          {hlText(cr.comentariu, anchorId)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col justify-center">
                {renderMarginalPlateForTopic('opinii-critice')}
              </aside>
            </article>
          )}
        </div>
      </div>
    </section>
  );
};
