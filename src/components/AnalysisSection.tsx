import React, { useState } from 'react';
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
import {
  AngelAndDemonEmblemSvg,
  ARCHIVAL_PLATES,
  ArchivalImage,
  EminescuSignatureSvg,
  LindenBranchSvg,
  MoonAndStarSvg,
} from './RomanticMotifs';
import { FontScale } from './PoemSection';

interface AnalysisSectionProps {
  fontScale: FontScale;
  activeTopicId: string;
  onSelectTopicId: (id: string) => void;
  onOpenPoem: () => void;
}

type GenezaSubTab = 'variante-trei' | 'perpessicius' | 'diferente' | 'maiorescu';

export const AnalysisSection: React.FC<AnalysisSectionProps> = ({
  fontScale,
  activeTopicId,
  onSelectTopicId,
  onOpenPoem,
}) => {
  const setActiveTopicId = onSelectTopicId;
  const [genezaSubTab, setGenezaSubTab] = useState<GenezaSubTab>('variante-trei');

  const proseSize = fontScale === 'projector' ? 'text-[17px]' : 'text-[15px]';

  const shouldRenderTopic = (id: string) => activeTopicId === id;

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
                fallbackTitle="Manuscris Luceafărul"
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
      <div className={`${fontScale === 'projector' ? 'max-w-none' : 'max-w-7xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        {/* Section Heading */}
        <div className="pb-4 border-b border-stone-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-stone-950 dark:text-amber-50">
            Analiza poemului „Luceafărul”
          </h2>
        </div>

        {/* Centered Poemul Button (opens full poem separated by I–V) */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onOpenPoem}
            className="inline-flex items-center justify-center px-5 py-1 text-[12.5px] leading-tight font-semibold border border-stone-900 dark:border-amber-400 bg-stone-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-stone-800 dark:hover:bg-amber-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
          >
            Poemul
          </button>
        </div>

        {/* Subordinate Topic Buttons — 2 Equal Compact Short Columns */}
        <div
          className="mt-2.5 grid grid-cols-2 gap-1.5 max-w-md mx-auto"
          role="tablist"
          aria-label="Subpunctele analizei"
        >
          {ANALYSIS_TOPICS.map((topic, idx) => {
            const active = activeTopicId === topic.id;
            const isLastOdd =
              ANALYSIS_TOPICS.length % 2 === 1 && idx === ANALYSIS_TOPICS.length - 1;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTopicId(topic.id)}
                className={`inline-flex items-center justify-center w-full px-2 py-1 text-[12px] leading-tight font-semibold border text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 ${
                  isLastOdd ? 'col-span-2 justify-self-center w-[calc(50%-0.1875rem)]' : ''
                } ${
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

        {/* Active Topic Panels — Unified Font & Uniform Text Size */}
        <div className="mt-7 space-y-8">
          {/* INTRODUCERE */}
          {shouldRenderTopic('introducere') && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-6 sm:p-8 shadow-sm">
              <div className="lg:col-span-8 space-y-4">
                <div className="pb-3 border-b border-stone-200 dark:border-slate-800">
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[0].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[0].fullTitle}
                  </h3>
                </div>
                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  Mihai Eminescu aparține, prin activitatea sa literară, epocii marilor clasici (junimiste), fiind un admirator sincer al folclorului românesc și un creator dotat cu un geniu incontestabil și cu o mare capacitate de integrare a culturii universale.
                </p>
                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  <em>Luceafărul</em> este un poem lirico-filosofic, de factură romantică, ce realizează o sinteză originală între tradițiile populare și cele culte, depășindu-le pe amândouă.
                </p>
                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  Poezia a fost citită mai întâi la ședințele cenaclului <em>Junimea</em> și publicată în anul 1883, la Viena, Iași și București. Ulterior, a fost preluată de Titu Maiorescu – care i-a adus ușoare modificări – în singurul volum antum al poetului, intitulat <em>Poesii</em>.
                </p>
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[1].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[1].fullTitle}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Subdiviziuni geneză și ediții">
                  {[
                    { id: 'variante-trei' as GenezaSubTab, label: 'Sursa & cele 3 variante' },
                    { id: 'perpessicius' as GenezaSubTab, label: 'Variantele Perpessicius (1873–1883)' },
                    { id: 'diferente' as GenezaSubTab, label: 'Diferențe cantitative & ideatice' },
                    { id: 'maiorescu' as GenezaSubTab, label: 'Stabilirea celor 98 catrene & T. Maiorescu' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setGenezaSubTab(tab.id)}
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

                {genezaSubTab === 'variante-trei' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-[#FAF7F0] dark:bg-slate-900/60 border border-stone-200 dark:border-slate-800 space-y-2.5">
                      <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        <strong className="font-semibold text-stone-950 dark:text-amber-100">
                          {GENEZA_DATA.sursaInspiratie.label}:{' '}
                        </strong>
                        {GENEZA_DATA.sursaInspiratie.text}
                      </p>
                      <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        <strong className="font-semibold text-stone-950 dark:text-amber-100">
                          {GENEZA_DATA.textIntermediar.label}:{' '}
                        </strong>
                        {GENEZA_DATA.textIntermediar.text}
                      </p>
                    </div>

                    <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                      Asemănări și deosebiri între cele trei variante
                    </h4>
                    <div className="space-y-3">
                      {GENEZA_DATA.treiVariante.map((v, i) => (
                        <div key={i} className="p-4 border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/40">
                          <h5 className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>{v.title}</h5>
                          <p className={`mt-1.5 leading-[1.65] text-justify text-stone-700 dark:text-slate-300 ${proseSize}`}>
                            {v.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {genezaSubTab === 'perpessicius' && (
                  <div className="space-y-4 pt-2">
                    <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                      Variantele poemului (Perpessicius și Petru Creția)
                    </h4>
                    <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                      {GENEZA_DATA.perpessiciusVariante.intro}
                    </p>
                    <p className={`p-3.5 text-justify bg-[#FAF7F0] dark:bg-slate-900/60 border border-stone-200 dark:border-slate-800 text-stone-800 dark:text-slate-200 ${proseSize}`}>
                      {GENEZA_DATA.perpessiciusVariante.preliminara}
                    </p>
                    <div className="border border-stone-200 dark:border-slate-800 divide-y divide-stone-200 dark:divide-slate-800">
                      {GENEZA_DATA.perpessiciusVariante.cinciVariante.map((item, idx) => (
                        <div key={idx} className="p-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                          <span className="tabular-nums text-sm font-semibold text-amber-900 dark:text-amber-300 sm:w-48 shrink-0">
                            {idx + 1}. {item.period}
                          </span>
                          <span className={`text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>{item.desc}</span>
                        </div>
                      ))}
                    </div>
                    <p className={`leading-[1.65] text-justify text-stone-700 dark:text-slate-300 ${proseSize}`}>
                      {GENEZA_DATA.perpessiciusVariante.alteAparitii}
                    </p>
                  </div>
                )}

                {genezaSubTab === 'diferente' && (
                  <div className="space-y-5 pt-2">
                    <div>
                      <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100 mb-2.5">
                        Diferențele cantitative și prozodice
                      </h4>
                      <ul className={`list-disc pl-5 space-y-2 text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {GENEZA_DATA.diferenteCantitative.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100 mb-2.5">
                        Diferențele ideatice
                      </h4>
                      <div className="space-y-3">
                        {GENEZA_DATA.diferenteIdeatice.map((item, idx) => (
                          <div key={idx} className="p-3.5 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/40">
                            <p className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>{item.label}</p>
                            <p className={`mt-1 text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}>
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
                      {GENEZA_DATA.stabilireaVariantei.steps.map((s, idx) => (
                        <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                          <h5 className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>{s.title}</h5>
                          <p className={`mt-1 text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}>
                            {s.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100 pt-2">
                      Intervenția lui Titu Maiorescu (comparație textuală)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 border border-stone-300 dark:border-slate-700 bg-[#FAF7F0] dark:bg-slate-900/80">
                        <p className="text-sm font-semibold text-stone-600 dark:text-slate-400 mb-2">
                          Textul original al lui M. Eminescu (Almanah / Convorbiri literare)
                        </p>
                        <div className={`italic text-stone-950 dark:text-amber-100 space-y-0.5 ${proseSize}`}>
                          {GENEZA_DATA.stabilireaVariantei.originalStanza.map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900/40">
                        <p className="text-sm font-semibold text-stone-600 dark:text-slate-400 mb-2">
                          Textul modificat de Titu Maiorescu (Poesii, 1883/1884)
                        </p>
                        <div className={`italic text-stone-950 dark:text-slate-200 space-y-0.5 ${proseSize}`}>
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
                        <div key={idx} className="p-3.5 border border-stone-200 dark:border-slate-800">
                          <p className={`font-semibold text-stone-950 dark:text-amber-100 ${proseSize}`}>{sc.title}</p>
                          <p className={`mt-1 text-justify text-stone-800 dark:text-slate-300 leading-[1.65] ${proseSize}`}>
                            {sc.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <aside className="lg:col-span-4 lg:border-l lg:border-stone-200 dark:lg:border-slate-800 lg:pl-6 flex flex-col gap-5">
                {renderMarginalPlateForTopic('geneza-variante')}
                <div className={`p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0] dark:bg-slate-900/60 space-y-2 text-stone-700 dark:text-slate-300 ${proseSize}`}>
                  <p className="font-semibold text-stone-950 dark:text-amber-100">Repere cronologice</p>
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[2].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[2].fullTitle}
                  </h3>
                </div>
                <p className={`font-medium text-justify text-stone-900 dark:text-amber-100 ${proseSize}`}>
                  {ROMANTISM_TEORIE.definitie}
                </p>
                <div className="space-y-4">
                  {ROMANTISM_TEORIE.aspecte.map((asp, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                      <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">{asp.title}</h4>
                      <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {asp.text}
                      </p>
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[3].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[3].fullTitle}
                  </h3>
                </div>
                {ARGUMENTE_ROMANTISM.map((arg, idx) => (
                  <div key={idx} className="space-y-3.5 pb-5 border-b border-stone-200 dark:border-slate-800 last:border-b-0 last:pb-0">
                    <p className="text-sm font-semibold text-amber-900 dark:text-amber-300">{arg.number}</p>
                    <h4 className="text-lg font-bold text-stone-950 dark:text-amber-50">{arg.title}</h4>
                    <div className="space-y-3">
                      {arg.items.map((item, j) => (
                        <div key={j} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 space-y-2">
                          <p className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>{item.actor}</p>
                          <p className={`text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}>
                            {item.text}
                          </p>
                          <blockquote className={`italic text-stone-900 dark:text-amber-100 pt-1 ${proseSize}`}>
                            {item.quote}
                          </blockquote>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[4].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[4].fullTitle}
                  </h3>
                </div>

                <div className="p-4 bg-[#FAF7F0] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-800 space-y-3">
                  <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                    {TEMA_DATA.marturisire}
                  </p>
                  <p className={`font-semibold leading-[1.65] text-justify text-stone-950 dark:text-amber-100 ${proseSize}`}>
                    {TEMA_DATA.enuntTema}
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-stone-900 dark:text-amber-100">
                    Două idei poetice comentate care susțin tema
                  </h4>
                  {TEMA_DATA.ideiPoetice.map((ideea, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 space-y-2">
                      <div className="flex flex-wrap items-baseline gap-2 text-sm text-stone-500 dark:text-slate-400">
                        <span className="font-semibold text-amber-900 dark:text-amber-300">{ideea.nr}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ideea.context}</span>
                      </div>
                      <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {ideea.text}
                      </p>
                      <blockquote className={`italic text-stone-950 dark:text-amber-100 pt-1 ${proseSize}`}>
                        {ideea.quote}
                      </blockquote>
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[5].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[5].fullTitle}
                  </h3>
                </div>
                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  {TITLUL_DATA.intro}
                </p>
                <div className="space-y-3.5">
                  {TITLUL_DATA.dimensiuni.map((dim, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                      <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">{dim.title}</h4>
                      <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {dim.text}
                      </p>
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[6].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[6].fullTitle}
                  </h3>
                </div>
                <blockquote className={`py-4 border-y border-stone-200 dark:border-slate-800 italic leading-[1.65] text-justify text-stone-900 dark:text-amber-100 ${proseSize}`}>
                  {LIRISMUL_DATA.citatCritici}
                </blockquote>
                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  {LIRISMUL_DATA.explicatieCritici}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {LIRISMUL_DATA.puncte.map((pct, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                      <h4 className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>{pct.title}</h4>
                      <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[7].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[7].fullTitle}
                  </h3>
                </div>
                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  {OPOZITIE_SIMETRIE_DATA.intro}
                </p>
                <div className="space-y-3.5">
                  {OPOZITIE_SIMETRIE_DATA.axe.map((ax, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                      <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">{ax.title}</h4>
                      <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {ax.text}
                      </p>
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[8].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[8].fullTitle}
                  </h3>
                </div>
                <div className="space-y-3.5">
                  {FIGURI_DE_STIL.map((fig, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                      <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">{fig.figura}</h4>
                      <p className={`mt-1 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {fig.explicatie}
                      </p>
                      {fig.subpuncte.length > 0 && (
                        <ul className={`mt-2 list-disc pl-5 space-y-1 text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                          {fig.subpuncte.map((sub, sIdx) => (
                            <li key={sIdx}>{sub}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[9].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[9].fullTitle}
                  </h3>
                </div>
                <div className="divide-y divide-stone-200 dark:divide-slate-800 border border-stone-200 dark:border-slate-800">
                  {MOTIVE_LITERARE.map((item, idx) => (
                    <div key={idx} className="p-4 space-y-1.5">
                      <h4 className={`font-semibold text-stone-950 dark:text-amber-200 ${proseSize}`}>{item.motiv}</h4>
                      <p className={`italic text-justify text-stone-800 dark:text-slate-200 leading-[1.65] ${proseSize}`}>
                        {item.citat}
                      </p>
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[10].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[10].fullTitle}
                  </h3>
                </div>

                <div className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">Valoarea operei</h4>
                  <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                    {INCHEIERE_DATA.valoare}
                  </p>
                </div>

                <div className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">
                    Viziunea filosofică (stoicismul și influența schopenhaueriană)
                  </h4>
                  <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                    {INCHEIERE_DATA.viziuneFilosofica}
                  </p>
                </div>

                <div className="p-4 border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 space-y-3">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">Mesajul de adâncime</h4>
                  {INCHEIERE_DATA.mesajAdancime.map((msg, idx) => (
                    <p key={idx} className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                      {msg}
                    </p>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[11].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[11].fullTitle}
                  </h3>
                </div>

                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  {TRADUCERI_DATA.introducere}
                </p>

                <div className="p-4 bg-[#FAF7F0] dark:bg-slate-900/70 border border-stone-200 dark:border-slate-800">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200 mb-1">
                    Dificultăți ale transpunerii în limbi străine
                  </h4>
                  <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                    {TRADUCERI_DATA.dificultati}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {TRADUCERI_DATA.limbi.map((tr, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/60 dark:bg-slate-900/40">
                      <h4 className="text-lg font-bold text-stone-950 dark:text-amber-200">{tr.limba}</h4>
                      <p className={`mt-1.5 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {tr.detalii}
                      </p>
                    </div>
                  ))}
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
                  <p className="text-sm text-stone-500 dark:text-slate-400">{ANALYSIS_TOPICS[12].subtitle}</p>
                  <h3 className="text-xl font-bold text-stone-950 dark:text-amber-50 mt-1">
                    {ANALYSIS_TOPICS[12].fullTitle}
                  </h3>
                </div>

                <p className={`leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                  {OPINII_CRITICE_DATA.introducere}
                </p>

                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-100 border-b border-stone-200 dark:border-slate-800 pb-2">
                    Analize clasice
                  </h4>
                  {OPINII_CRITICE_DATA.criticiVechi.map((cr, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-[#FAF7F0]/70 dark:bg-slate-900/50 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="text-lg font-bold text-stone-950 dark:text-amber-200">{cr.autor}</h5>
                        <span className="text-sm text-stone-500 dark:text-slate-400">{cr.perspectiva}</span>
                      </div>
                      <p className={`italic font-medium text-amber-900 dark:text-amber-300/90 ${proseSize}`}>{cr.opera}</p>
                      <p className={`pt-1 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {cr.comentariu}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-2">
                  <h4 className="text-lg font-bold text-stone-950 dark:text-amber-100 border-b border-stone-200 dark:border-slate-800 pb-2">
                    Analize moderne
                  </h4>
                  {OPINII_CRITICE_DATA.criticiModerne.map((cr, idx) => (
                    <div key={idx} className="p-4 border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="text-lg font-bold text-stone-950 dark:text-amber-200">{cr.autor}</h5>
                        <span className="text-sm text-stone-500 dark:text-slate-400">{cr.perspectiva}</span>
                      </div>
                      <p className={`italic font-medium text-amber-900 dark:text-amber-300/90 ${proseSize}`}>{cr.opera}</p>
                      <p className={`pt-1 leading-[1.65] text-justify text-stone-800 dark:text-slate-200 ${proseSize}`}>
                        {cr.comentariu}
                      </p>
                    </div>
                  ))}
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
