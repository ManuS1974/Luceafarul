import React from 'react';
import {
  AngelAndDemonEmblemSvg,
  ARCHIVAL_PLATES,
  ArchivalImage,
  EminescuSignatureSvg,
  LakeRipplesWindowSvg,
  LindenBranchSvg,
  MoonAndStarSvg,
} from './RomanticMotifs';

export const MarginalArchiveRail: React.FC = () => {
  return (
    <section
      id="galerie-marginala"
      className="py-8 sm:py-10 bg-[#F4EFE4] dark:bg-[#0E1525]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2 Primary Archival Plates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-3 shadow-sm">
            <div className="aspect-[16/9] overflow-hidden bg-stone-100 dark:bg-slate-800">
              <ArchivalImage
                src={ARCHIVAL_PLATES.manuscript.src}
                alt={ARCHIVAL_PLATES.manuscript.title}
                fallbackTitle='Manuscris „Luceafărul”'
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-3 shadow-sm">
            <div className="aspect-[16/9] overflow-hidden bg-stone-100 dark:bg-slate-800">
              <ArchivalImage
                src={ARCHIVAL_PLATES.nocturnalLake.src}
                alt={ARCHIVAL_PLATES.nocturnalLake.title}
                fallbackTitle="Lacul, teii și luna"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stylized Motifs & Authentic Signature Plate — NO LABELS BELOW STYLIZED IMAGES */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-4 flex items-center justify-center">
            <EminescuSignatureSvg className="h-14 sm:h-16 w-auto" />
          </div>

          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-4 flex items-center justify-center">
            <LindenBranchSvg className="w-16 h-16 text-amber-900 dark:text-amber-300" />
          </div>

          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-4 flex items-center justify-center">
            <MoonAndStarSvg className="w-14 h-14 text-indigo-900 dark:text-amber-300" />
          </div>

          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-4 flex items-center justify-center">
            <LakeRipplesWindowSvg className="w-16 h-16 text-stone-800 dark:text-amber-200" />
          </div>

          <div className="bg-white dark:bg-[#11192B] border border-stone-300/90 dark:border-slate-700/90 p-4 flex items-center justify-center">
            <AngelAndDemonEmblemSvg className="w-20 h-16 text-amber-900 dark:text-amber-300" />
          </div>
        </div>
      </div>
    </section>
  );
};
