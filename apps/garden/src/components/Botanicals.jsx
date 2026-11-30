import { useMemo } from 'react';

const LEAF = 'M0 0 C6 -10 6 -24 0 -34 C-6 -24 -6 -10 0 0 Z';

/** Eucalyptus-style sprig: a curved stem with alternating leaves. */
export function Sprig({ className = '', leaves = 9 }) {
  return (
    <svg viewBox="0 0 120 220" className={className} fill="none" aria-hidden="true">
      <path d="M60 216 C58 170 66 120 58 70 C54 44 60 20 64 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      {Array.from({ length: leaves }, (_, i) => {
        const t = i / (leaves - 1);
        const y = 200 - t * 190;
        const side = i % 2 ? 1 : -1;
        const x = 60 + Math.sin(t * 3) * 4;
        return (
          <path
            key={i}
            d={LEAF}
            transform={`translate(${x} ${y}) rotate(${side * (50 - t * 20)}) scale(${1 - t * 0.35})`}
            fill="currentColor"
            fillOpacity={0.18 + (i % 3) * 0.08}
            stroke="currentColor"
            strokeWidth=".8"
          />
        );
      })}
    </svg>
  );
}

/** Five-petal blossom. */
export function Blossom({ className = '' }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="30" cy="16" rx="9" ry="14" transform={`rotate(${a} 30 30)`} fill="currentColor" fillOpacity=".55" />
      ))}
      <circle cx="30" cy="30" r="5" fill="#F2D7A6" />
    </svg>
  );
}

/** A full wreath of leaves and blossoms. */
export function Wreath({ className = '' }) {
  const items = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * Math.PI * 2;
        return { x: 150 + Math.cos(a) * 128, y: 150 + Math.sin(a) * 128, r: (a * 180) / Math.PI + (i % 2 ? 60 : 120), s: 0.9 + (i % 4) * 0.12 };
      }),
    []
  );
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <circle cx="150" cy="150" r="128" fill="none" stroke="#3F5243" strokeOpacity=".5" strokeWidth="1" />
      {items.map((l, i) => (
        <path key={i} d={LEAF} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`} fill={i % 3 ? '#8FA58A' : '#3F5243'} fillOpacity={i % 3 ? 0.8 : 0.6} />
      ))}
      {[20, 95, 160, 230, 300].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <g key={deg} transform={`translate(${150 + Math.cos(a) * 128 - 14} ${150 + Math.sin(a) * 128 - 14}) scale(.48)`}>
            {[0, 72, 144, 216, 288].map((p) => (
              <ellipse key={p} cx="30" cy="16" rx="9" ry="14" transform={`rotate(${p} 30 30)`} fill="#E9C4BE" />
            ))}
            <circle cx="30" cy="30" r="5" fill="#F2D7A6" />
          </g>
        );
      })}
    </svg>
  );
}

/** Dense foliage panel for the garden gate (procedural, deterministic). */
export function Foliage({ className = '', seed = 1 }) {
  const leaves = useMemo(() => {
    let s = seed * 9301;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 180 }, () => ({
      x: rnd() * 400,
      y: rnd() * 800,
      r: rnd() * 360,
      sc: 1.4 + rnd() * 2.6,
      c: ['#3F5243', '#55705a', '#8FA58A', '#6f8a6c', '#2f3a31'][Math.floor(rnd() * 5)],
    }));
  }, [seed]);
  return (
    <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="400" height="800" fill="#2f3a31" />
      {leaves.map((l, i) => (
        <path key={i} d={LEAF} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.sc})`} fill={l.c} />
      ))}
    </svg>
  );
}

/** Thin divider with a centred blossom. */
export function LeafDivider({ className = '' }) {
  return (
    <svg viewBox="0 0 200 24" className={className} fill="none" aria-hidden="true">
      <path d="M0 12 H80 M120 12 H200" stroke="currentColor" strokeWidth=".8" />
      <path d={LEAF} transform="translate(92 12) rotate(-70) scale(.45)" fill="currentColor" fillOpacity=".5" />
      <path d={LEAF} transform="translate(108 12) rotate(70) scale(.45)" fill="currentColor" fillOpacity=".5" />
      <circle cx="100" cy="12" r="3.5" fill="#E9C4BE" />
    </svg>
  );
}
