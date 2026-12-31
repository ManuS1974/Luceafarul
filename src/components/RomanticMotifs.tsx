import React, { useState } from 'react';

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
    src: '/src/assets/images/eminescu_portrait_1869_1797144953184.jpg',
  },
  {
    id: 'bucuresti-1878',
    year: '1878',
    city: 'București',
    photographer: 'Atelier Franz Duschek',
    caption: 'Portretul din perioada bucureșteană (1878), din anii activității intense la „Timpul” și ai redactării primelor variante ale „Luceafărului”.',
    src: '/src/assets/images/eminescu_portrait_1878_1797144953883.jpg',
  },
  {
    id: 'iasi-1884',
    year: '1884',
    city: 'Iași',
    photographer: 'Atelier Nestor Heck',
    caption: 'Portretul de la Iași (1884), realizat la un an după publicarea formei definitive a poemului „Luceafărul” (1883).',
    src: '/src/assets/images/eminescu_portrait_1884_1797144954031.jpg',
  },
  {
    id: 'botosani-1887',
    year: '1887',
    city: 'Botoșani',
    photographer: 'Atelier Jean Bielig',
    caption: 'Ultimul portret fotografic al poetului, realizat la Botoșani în 1887.',
    src: '/src/assets/images/eminescu_portrait_1887_1797144954844.jpg',
  },
];

export const ARCHIVAL_PLATES = {
  manuscript: {
    src: '/src/assets/images/luceafarul_manuscript_page_1797146620830.jpg',
    title: 'Eșantion de manuscris „Luceafărul”',
    caption: 'Filă de manuscris cu strofe din „Luceafărul” și corecturi în cerneală sepia (fondul manuscriselor eminesciene).',
  },
  nocturnalLake: {
    src: '/src/assets/images/luceafarul_nocturnal_landscape_1797144954933.jpg',
    title: 'Peisaj nocturn: lacul, teii și luna',
    caption: 'Decor romantic eminescian: lacul liniștit, teii înfloriți, lumina selenar-stelară și contemplația nocturnă.',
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
    src="/assets/aistudio/Semn_tur__poet_12280f80.png"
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


