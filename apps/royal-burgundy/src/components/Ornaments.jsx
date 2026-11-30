import { useMemo } from 'react';

const PETAL = 'M0 0 C-6 -8 -6 -18 0 -26 C6 -18 6 -8 0 0 Z';
const SMALL = 'M0 0 C-3 -4 -3 -9 0 -13 C3 -9 3 -4 0 0 Z';

/** Concentric Rajasthani mandala. Use `className` for size, colour and spin. */
export function Mandala({ className = '', strokeWidth = 0.6 }) {
  const ring = (n, r, d, extra = {}) =>
    Array.from({ length: n }, (_, i) => (
      <path key={`${r}-${i}`} d={d} transform={`rotate(${(i * 360) / n} 100 100) translate(100 ${100 - r})`} {...extra} />
    ));
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
      <circle cx="100" cy="100" r="6" />
      <circle cx="100" cy="100" r="12" strokeDasharray="1 2" />
      {ring(8, 12, SMALL)}
      <circle cx="100" cy="100" r="28" />
      {ring(16, 28, PETAL)}
      <circle cx="100" cy="100" r="56" />
      <circle cx="100" cy="100" r="60" strokeDasharray="0.6 2.4" />
      {ring(24, 60, PETAL)}
      {ring(24, 86, SMALL)}
      <circle cx="100" cy="100" r="88" />
      <circle cx="100" cy="100" r="94" strokeDasharray="2 3" />
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        return <circle key={i} cx={100 + Math.cos(a) * 97.5} cy={100 + Math.sin(a) * 97.5} r=".9" fill="currentColor" stroke="none" />;
      })}
    </svg>
  );
}

/** Shared SVG defs: a Mughal pointed arch clip path (objectBoundingBox so it scales to any box). */
export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <clipPath id="arch" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.3 C0,0.17 0.2,0.1 0.36,0.06 C0.44,0.04 0.48,0.02 0.5,0 C0.52,0.02 0.56,0.04 0.64,0.06 C0.8,0.1 1,0.17 1,0.3 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Arch outline drawn over an arched photo. */
export function ArchOutline({ className = '' }) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
      <path
        d="M0,140 L0,42 C0,23.8 20,14 36,8.4 C44,5.6 48,2.8 50,0 C52,2.8 56,5.6 64,8.4 C80,14 100,23.8 100,42 L100,140"
        stroke="currentColor"
        strokeWidth=".5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Gold divider with a lotus-and-diamond centre. */
export function GoldDivider({ className = '', width = 240 }) {
  return (
    <svg viewBox="0 0 240 28" width={width} className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".8">
        <path d="M0 14 H86" />
        <path d="M154 14 H240" />
        <path d="M20 14 L26 10 L32 14 L26 18 Z M208 14 L214 10 L220 14 L214 18 Z" fill="currentColor" fillOpacity=".4" />
        <path d="M120 2 L132 14 L120 26 L108 14 Z" />
        <path d="M120 7 L127 14 L120 21 L113 14 Z" fill="currentColor" />
        <path d="M108 14 C100 8 94 8 88 14 C94 20 100 20 108 14 Z" />
        <path d="M132 14 C140 8 146 8 152 14 C146 20 140 20 132 14 Z" />
      </g>
    </svg>
  );
}

/** Royal crest: monogram inside a scalloped medallion with a small crown of dots. */
export function Crest({ letters = ['M', 'R'], className = '' }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".8">
        <path d="M60 4 L66 14 L60 12 L54 14 Z" fill="currentColor" />
        <circle cx="46" cy="16" r="1.6" fill="currentColor" />
        <circle cx="74" cy="16" r="1.6" fill="currentColor" />
        <circle cx="60" cy="72" r="48" />
        <circle cx="60" cy="72" r="43" strokeDasharray="1 3" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <circle key={i} cx={60 + Math.cos(a) * 52} cy={72 + Math.sin(a) * 52} r="2.6" />;
        })}
      </g>
      <text x="60" y="84" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="30" fill="currentColor" letterSpacing="2">
        {letters[0]}
        <tspan fontFamily="Great Vibes, cursive" fontSize="22" dx="1" dy="-2">&amp;</tspan>
        <tspan dy="2">{letters[1]}</tspan>
      </text>
    </svg>
  );
}

/** Molten gold wax seal. */
export function GoldSeal({ letters = ['M', 'R'], className = '' }) {
  const edge = useMemo(() => {
    const pts = [];
    const n = 48;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = 74 + Math.sin(i * 2.3) * 3 + Math.cos(i * 1.7) * 2.6 + (i % 6 === 0 ? 3.5 : 0);
      pts.push(`${(80 + Math.cos(a) * r).toFixed(1)},${(80 + Math.sin(a) * r).toFixed(1)}`);
    }
    return `M${pts.join(' L')} Z`;
  }, []);
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="goldWax" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#fff1c9" />
          <stop offset="35%" stopColor="#e2bf78" />
          <stop offset="75%" stopColor="#a9823b" />
          <stop offset="100%" stopColor="#6f5320" />
        </radialGradient>
        <radialGradient id="goldWaxInner" cx="65%" cy="70%" r="80%">
          <stop offset="0%" stopColor="#b48d45" />
          <stop offset="100%" stopColor="#e7c88a" />
        </radialGradient>
        <filter id="goldShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#140206" floodOpacity=".6" />
        </filter>
      </defs>
      <path d={edge} fill="url(#goldWax)" filter="url(#goldShadow)" />
      <circle cx="80" cy="80" r="55" fill="url(#goldWaxInner)" />
      <circle cx="80" cy="80" r="55" fill="none" stroke="#7a5a22" strokeOpacity=".55" strokeWidth="2" />
      <circle cx="80" cy="80" r="48" fill="none" stroke="#5a0f1e" strokeOpacity=".55" strokeWidth=".8" strokeDasharray="1.2 3" />
      <text x="80" y="92" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="32" fill="#5a0f1e" fillOpacity=".85" letterSpacing="1">
        {letters[0]}
        <tspan fontFamily="Great Vibes, cursive" fontSize="24" dy="-3">&amp;</tspan>
        <tspan dy="3">{letters[1]}</tspan>
      </text>
      <ellipse cx="56" cy="48" rx="20" ry="8" fill="#fff" opacity=".28" transform="rotate(-32 56 48)" />
    </svg>
  );
}

/** Filigree corner used on cards and frames. */
export function Filigree({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="currentColor" strokeWidth=".8" aria-hidden="true">
      <path d="M2 2 H40 M2 2 V40" />
      <path d="M8 8 H30 M8 8 V30" strokeOpacity=".6" />
      <path d="M8 8 C20 10 28 18 30 30 C18 28 10 20 8 8 Z" fill="currentColor" fillOpacity=".12" />
      <circle cx="40" cy="2" r="1.8" fill="currentColor" />
      <circle cx="2" cy="40" r="1.8" fill="currentColor" />
      <path d="M44 2 L50 2 M2 44 L2 50" strokeDasharray="1 2" />
    </svg>
  );
}
