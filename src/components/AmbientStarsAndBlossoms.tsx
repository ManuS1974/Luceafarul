import React from 'react';

interface ParticleSpec {
  id: string;
  kind: 'star' | 'blossom';
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  drift: 'a' | 'b';
}

// Balanced spread: slightly richer on side margins and lighter across the reading column
const PARTICLES: ParticleSpec[] = [
  // Stars
  { id: 's1', kind: 'star', leftPct: 4, sizePx: 14, durationSec: 17, delaySec: -2, opacity: 0.62, drift: 'a' },
  { id: 's2', kind: 'star', leftPct: 12, sizePx: 11, durationSec: 21, delaySec: -9, opacity: 0.56, drift: 'b' },
  { id: 's3', kind: 'star', leftPct: 24, sizePx: 10, durationSec: 24, delaySec: -5, opacity: 0.34, drift: 'a' },
  { id: 's4', kind: 'star', leftPct: 38, sizePx: 11, durationSec: 22, delaySec: -14, opacity: 0.3, drift: 'b' },
  { id: 's5', kind: 'star', leftPct: 52, sizePx: 10, durationSec: 26, delaySec: -11, opacity: 0.28, drift: 'a' },
  { id: 's6', kind: 'star', leftPct: 68, sizePx: 11, durationSec: 23, delaySec: -3, opacity: 0.32, drift: 'b' },
  { id: 's7', kind: 'star', leftPct: 81, sizePx: 12, durationSec: 19, delaySec: -12, opacity: 0.58, drift: 'a' },
  { id: 's8', kind: 'star', leftPct: 89, sizePx: 15, durationSec: 18, delaySec: -7, opacity: 0.64, drift: 'b' },
  { id: 's9', kind: 'star', leftPct: 96, sizePx: 11, durationSec: 22, delaySec: -16, opacity: 0.56, drift: 'a' },
  { id: 's10', kind: 'star', leftPct: 16, sizePx: 12, durationSec: 25, delaySec: -19, opacity: 0.5, drift: 'b' },
  { id: 's11', kind: 'star', leftPct: 74, sizePx: 10, durationSec: 27, delaySec: -8, opacity: 0.34, drift: 'a' },
  // Linden blossoms (flori de tei)
  { id: 'b1', kind: 'blossom', leftPct: 7, sizePx: 18, durationSec: 20, delaySec: -4, opacity: 0.64, drift: 'b' },
  { id: 'b2', kind: 'blossom', leftPct: 15, sizePx: 15, durationSec: 23, delaySec: -13, opacity: 0.58, drift: 'a' },
  { id: 'b3', kind: 'blossom', leftPct: 29, sizePx: 14, durationSec: 25, delaySec: -6, opacity: 0.34, drift: 'b' },
  { id: 'b4', kind: 'blossom', leftPct: 45, sizePx: 13, durationSec: 27, delaySec: -17, opacity: 0.28, drift: 'a' },
  { id: 'b5', kind: 'blossom', leftPct: 60, sizePx: 14, durationSec: 24, delaySec: -1, opacity: 0.32, drift: 'b' },
  { id: 'b6', kind: 'blossom', leftPct: 77, sizePx: 15, durationSec: 21, delaySec: -10, opacity: 0.54, drift: 'a' },
  { id: 'b7', kind: 'blossom', leftPct: 86, sizePx: 18, durationSec: 19, delaySec: -15, opacity: 0.66, drift: 'b' },
  { id: 'b8', kind: 'blossom', leftPct: 93, sizePx: 15, durationSec: 22, delaySec: -8, opacity: 0.6, drift: 'a' },
  { id: 'b9', kind: 'blossom', leftPct: 2, sizePx: 16, durationSec: 24, delaySec: -18, opacity: 0.6, drift: 'a' },
  { id: 'b10', kind: 'blossom', leftPct: 98, sizePx: 14, durationSec: 26, delaySec: -3, opacity: 0.56, drift: 'b' },
  { id: 'b11', kind: 'blossom', leftPct: 33, sizePx: 13, durationSec: 28, delaySec: -20, opacity: 0.3, drift: 'a' },
  { id: 'b12', kind: 'blossom', leftPct: 71, sizePx: 14, durationSec: 25, delaySec: -11, opacity: 0.34, drift: 'b' },
];

const StarGlyph: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="block"
  >
    <path
      d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z"
      className="fill-amber-600/90 dark:fill-amber-200/95"
    />
    <circle cx="12" cy="12" r="2.2" className="fill-amber-100 dark:fill-white" />
  </svg>
);

const LindenBlossomGlyph: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="block"
  >
    {/* Five delicate linden blossom petals */}
    <ellipse
      cx="12"
      cy="6.3"
      rx="3"
      ry="4.5"
      className="fill-amber-200/95 stroke-amber-700/75 dark:fill-amber-100/90 dark:stroke-amber-300/80"
      strokeWidth="0.9"
    />
    <ellipse
      cx="12"
      cy="6.3"
      rx="3"
      ry="4.5"
      transform="rotate(72 12 12)"
      className="fill-amber-200/95 stroke-amber-700/75 dark:fill-amber-100/90 dark:stroke-amber-300/80"
      strokeWidth="0.9"
    />
    <ellipse
      cx="12"
      cy="6.3"
      rx="3"
      ry="4.5"
      transform="rotate(144 12 12)"
      className="fill-amber-200/95 stroke-amber-700/75 dark:fill-amber-100/90 dark:stroke-amber-300/80"
      strokeWidth="0.9"
    />
    <ellipse
      cx="12"
      cy="6.3"
      rx="3"
      ry="4.5"
      transform="rotate(216 12 12)"
      className="fill-amber-200/95 stroke-amber-700/75 dark:fill-amber-100/90 dark:stroke-amber-300/80"
      strokeWidth="0.9"
    />
    <ellipse
      cx="12"
      cy="6.3"
      rx="3"
      ry="4.5"
      transform="rotate(288 12 12)"
      className="fill-amber-200/95 stroke-amber-700/75 dark:fill-amber-100/90 dark:stroke-amber-300/80"
      strokeWidth="0.9"
    />
    {/* Golden stamen center */}
    <circle cx="12" cy="12" r="2.6" className="fill-amber-600/90 dark:fill-amber-400/95" />
    <circle cx="12" cy="12" r="1.1" className="fill-yellow-100 dark:fill-amber-100" />
  </svg>
);

export const AmbientStarsAndBlossoms: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden select-none"
    >
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className={`absolute top-0 ${p.drift === 'a' ? 'ambient-drift-a' : 'ambient-drift-b'}`}
          style={
            {
              left: `${p.leftPct}%`,
              '--drift-duration': `${p.durationSec}s`,
              '--drift-delay': `${p.delaySec}s`,
              '--petal-opacity': String(p.opacity),
            } as React.CSSProperties
          }
        >
          {p.kind === 'star' ? (
            <StarGlyph size={p.sizePx} />
          ) : (
            <LindenBlossomGlyph size={p.sizePx} />
          )}
        </span>
      ))}
    </div>
  );
};
