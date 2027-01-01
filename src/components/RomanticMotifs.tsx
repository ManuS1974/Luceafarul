import React, { useState } from 'react';

const withBase = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface ArchivalPortrait {
  id: string;
  year: string;
  city: string;
  photographer: string;
  caption: string;
  src: string;
}

export const EMINESCU_PORTRAITS: ArchivalPortrait[] = [
  {
    id: 'praga-1869',
    year: '1869',
    city: 'Praga',
    photographer: 'Atelier Jan Tomáš',
    caption: 'Primul portret fotografic cunoscut al tânărului Mihai Eminescu (19 ani), realizat la Praga în 1869.',
    src: withBase('src/assets/images/eminescu_portrait_1869_1797144953184.jpg'),
  },
  {
    id: 'bucuresti-1878',
    year: '1878',
    city: 'București',
    photographer: 'Atelier Franz Duschek',
    caption: 'Portretul din perioada bucureșteană (1878), din anii activității intense la „Timpul” și ai redactării primelor variante ale „Luceafărului”.',
    src: withBase('src/assets/images/eminescu_portrait_1878_1797144953883.jpg'),
  },
  {
    id: 'iasi-1884',
    year: '1884',
    city: 'Iași',
    photographer: 'Atelier Nestor Heck',
    caption: 'Portretul de la Iași (1884), realizat la un an după publicarea formei definitive a poemului „Luceafărul” (1883).',
    src: withBase('src/assets/images/eminescu_portrait_1884_1797144954031.jpg'),
  },
  {
    id: 'botosani-1887',
    year: '1887',
    city: 'Botoșani',
    photographer: 'Atelier Jean Bielig',
    caption: 'Ultimul portret fotografic al poetului, realizat la Botoșani în 1887.',
    src: withBase('src/assets/images/eminescu_portrait_1887_1797144954844.jpg'),
  },
];

export const ARCHIVAL_PLATES = {
  manuscript: {
    src: withBase('src/assets/images/luceafarul_manuscript_page_1797146620830.jpg'),
    title: 'Eșantion de manuscris „Luceafărul”',
    caption: 'Filă de manuscris cu strofe din „Luceafărul” și corecturi în cerneală sepia (fondul manuscriselor eminesciene).',
  },
  nocturnalLake: {
    src: withBase('src/assets/images/luceafarul_nocturnal_landscape_1797144954933.jpg'),
    title: 'Peisaj nocturn: lacul, teii și luna',
    caption: 'Decor romantic eminescian: lacul liniștit, teii înfloriți, lumina selenar-stelară și contemplația nocturnă.',
  },
  tablou1: {
    src: withBase('src/assets/images/tablou_1_fereastra_1798827588254.jpg'),
    title: 'Fereastra și Luceafărul deasupra mării',
    caption: 'Tabloul I: contemplarea astrului la fereastra castelului.',
  },
  tablou2: {
    src: withBase('src/assets/images/tablou_2_metamorfoza_1798827589270.jpg'),
    title: 'Oglinda metamorfozelor: înger și demon',
    caption: 'Tabloul II: cele două întrupări ale Luceafărului reflectate în oglindă.',
  },
  tablou3: {
    src: withBase('src/assets/images/tablou_3_castel_idila_1798827590377.jpg'),
    title: 'Idila pământeană la castel',
    caption: 'Tabloul III: apropierea dintre Cătălin și Cătălina în decor terestru.',
  },
  tablou4: {
    src: withBase('src/assets/images/tablou_4_zbor_cosmic_1798827588917.jpg'),
    title: 'Zborul cosmic spre haosul primordial',
    caption: 'Tabloul IV: călătoria intersiderală a lui Hyperion spre Demiurg.',
  },
};

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Document de arhivă',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-stone-100 dark:bg-slate-800/80 text-stone-500 dark:text-slate-400 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MoonAndStarSvg className="w-10 h-10 mb-2 opacity-60" />
        <span className="font-display italic text-sm">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

// Semnătura olografă autentică a poetului Mihai Eminescu
export const EminescuSignatureSvg: React.FC<{ className?: string }> = ({ className = 'h-16 w-auto' }) => (
  <img
    src={withBase('assets/aistudio/Semn_tur__poet_12280f80.png')}
    alt="Semnătura olografă a lui Mihai Eminescu"
    referrerPolicy="no-referrer"
    className={`object-contain mix-blend-multiply dark:invert dark:mix-blend-screen select-none ${className}`}
  />
);

export const MoonAndStarSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M36 12C25.5 13.5 18 22.4 18 33C18 44.6 27.4 54 39 54C44.1 54 48.8 52.1 52.4 49C42.2 49.4 33.6 41.2 33.6 30.8C33.6 23.1 38.2 16.5 44.8 13.5C42 12.4 39 11.7 36 12Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M47 16L48.7 21.3L54 23L48.7 24.7L47 30L45.3 24.7L40 23L45.3 21.3L47 16Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="18" r="1" fill="currentColor" />
    <circle cx="51" cy="37" r="1" fill="currentColor" />
  </svg>
);

export const LindenBranchSvg: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M16 98C36 82 62 56 96 22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path
      d="M48 68C32 62 24 44 36 32C48 24 62 34 62 50C62 58 55 64 48 68Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M36 32C42 44 46 56 48 68" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
    <path
      d="M72 46C88 46 102 36 102 22C90 16 74 24 72 38Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M58 58C64 72 62 84 56 92" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M56 76C68 78 76 84 82 92" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    <circle cx="56" cy="95" r="3" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="84" cy="95" r="3" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="70" cy="100" r="2.5" stroke="currentColor" strokeWidth="1.2" />
    <path d="M58 58C68 62 76 60 82 54" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
  </svg>
);

export const AngelAndDemonEmblemSvg: React.FC<{ className?: string }> = ({ className = 'w-28 h-24' }) => (
  <svg viewBox="0 0 140 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M66 52C52 34 32 24 14 26C20 38 30 46 44 50C30 50 20 55 16 62C30 62 46 58 66 52Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <circle cx="46" cy="20" r="5" stroke="currentColor" strokeWidth="1.2" />
    <line x1="70" y1="14" x2="70" y2="82" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
    <path
      d="M74 52C88 34 108 24 126 26C120 38 110 46 96 50C110 50 120 55 124 62C110 62 94 58 74 52Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M86 22L90 14L95 21L101 15L102 24L86 22Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const LakeRipplesWindowSvg: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path d="M26 70V38C26 24.7 36.7 14 50 14C63.3 14 74 24.7 74 38V70H26Z" stroke="currentColor" strokeWidth="1.4" />
    <line x1="50" y1="14" x2="50" y2="70" stroke="currentColor" strokeWidth="1.1" />
    <line x1="26" y1="44" x2="74" y2="44" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="62" cy="27" r="3" stroke="currentColor" strokeWidth="1.2" />
    <path d="M18 78C30 75 40 81 50 78C60 75 70 81 82 78" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M26 86C36 83 44 88 52 86C60 84 68 88 76 86" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
  </svg>
);
export const CosmicOrbitSvg: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <circle cx="50" cy="50" r="9" stroke="currentColor" strokeWidth="1.4" />
    <ellipse cx="50" cy="50" rx="38" ry="15" transform="rotate(-24 50 50)" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
    <ellipse cx="50" cy="50" rx="34" ry="12" transform="rotate(32 50 50)" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
    <circle cx="20" cy="61" r="2.6" fill="currentColor" />
    <circle cx="79" cy="39" r="2.2" fill="currentColor" />
    <circle cx="67" cy="70" r="1.8" fill="currentColor" />
  </svg>
);

/**
 * Exact centered poetic title block shared across Home, Teste, and Joacă
 * (moon/star divider, Luceafărul, right-aligned M. Eminescu, sparkle subtitle, signature).
 */
export const PoemHeroTitleBlock: React.FC = () => (
  <div className="text-center px-2 sm:px-4 py-1">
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
  </div>
);
