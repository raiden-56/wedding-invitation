import { useMemo } from 'react';

/** Delicate line-art jasmine vine for card corners. Rotate via className for other corners. */
export function FloralCorner({ className = '' }) {
  const leaf = 'M0 0 C5 -6 14 -6 20 0 C14 6 5 6 0 0 Z';
  const leaves = [
    [26, 9, 15],
    [52, 20, 35],
    [74, 42, 58],
    [88, 70, 75],
    [9, 26, 75],
    [20, 52, 55],
    [42, 74, 32],
    [70, 88, 15],
  ];
  return (
    <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
        <path d="M4 4 C40 10 70 30 88 66 C98 88 102 112 100 146" />
        <path d="M4 4 C10 40 30 70 66 88 C88 98 112 102 146 100" />
        <path d="M30 30 C46 34 58 46 62 62" opacity=".6" />
        {leaves.map(([x, y, r], i) => (
          <path key={i} d={leaf} transform={`translate(${x} ${y}) rotate(${r})`} fill="currentColor" fillOpacity=".12" />
        ))}
        {/* jasmine flower */}
        <g transform="translate(36 36)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="3.4" ry="7" transform={`rotate(${a})`} fill="currentColor" fillOpacity=".08" />
          ))}
          <circle r="1.8" fill="currentColor" />
        </g>
        <g transform="translate(100 146) scale(.6)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="3.4" ry="7" transform={`rotate(${a})`} />
          ))}
        </g>
        <g transform="translate(146 100) scale(.6)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="3.4" ry="7" transform={`rotate(${a})`} />
          ))}
        </g>
        {[
          [62, 18],
          [18, 62],
          [80, 54],
          [54, 80],
          [112, 96],
          [96, 112],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.2" fill="currentColor" stroke="none" />
        ))}
      </g>
    </svg>
  );
}

/** Thin rule with a lotus at its heart. */
export function Divider({ className = '', width = 220 }) {
  return (
    <svg viewBox="0 0 220 24" width={width} className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="0.8">
        <path d="M0 12 H88" />
        <path d="M132 12 H220" />
        <circle cx="84" cy="12" r="1.4" fill="currentColor" />
        <circle cx="136" cy="12" r="1.4" fill="currentColor" />
        <path d="M110 3 C104 9 104 15 110 21 C116 15 116 9 110 3 Z" fill="currentColor" fillOpacity=".15" />
        <path d="M110 21 C100 20 95 14 94 9 C101 10 106 14 110 21 Z" />
        <path d="M110 21 C120 20 125 14 126 9 C119 10 114 14 110 21 Z" />
      </g>
    </svg>
  );
}

/** Circular monogram badge. */
export function Monogram({ letters = ['A', 'K'], className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth=".8" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth=".5" strokeDasharray="1 4" />
      <text x="60" y="72" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="38" fill="currentColor">
        {letters[0]}
        <tspan fontSize="22" dx="2" dy="-4">&amp;</tspan>
        <tspan dx="2" dy="4">{letters[1]}</tspan>
      </text>
    </svg>
  );
}

/** Pressed wax seal with an irregular, poured edge. */
export function WaxSeal({ letters = ['A', 'K'], className = '' }) {
  const edge = useMemo(() => {
    const pts = [];
    const n = 44;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = 74 + Math.sin(i * 2.7) * 3.2 + Math.cos(i * 1.3) * 2.4 + (i % 5 === 0 ? 3 : 0);
      pts.push(`${(80 + Math.cos(a) * r).toFixed(1)},${(80 + Math.sin(a) * r).toFixed(1)}`);
    }
    return `M${pts.join(' L')} Z`;
  }, []);

  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#c48a72" />
          <stop offset="45%" stopColor="#8e5b4a" />
          <stop offset="100%" stopColor="#552e24" />
        </radialGradient>
        <radialGradient id="waxInner" cx="60%" cy="65%" r="70%">
          <stop offset="0%" stopColor="#7d4c3d" />
          <stop offset="100%" stopColor="#a56c58" />
        </radialGradient>
        <linearGradient id="goldInk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6e4b8" />
          <stop offset="50%" stopColor="#d9b877" />
          <stop offset="100%" stopColor="#a88246" />
        </linearGradient>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#3a2219" floodOpacity=".35" />
        </filter>
      </defs>
      <path d={edge} fill="url(#wax)" filter="url(#sealShadow)" />
      <circle cx="80" cy="80" r="56" fill="url(#waxInner)" />
      <circle cx="80" cy="80" r="56" fill="none" stroke="#5e3529" strokeOpacity=".5" strokeWidth="2" />
      <circle cx="80" cy="80" r="49" fill="none" stroke="url(#goldInk)" strokeWidth=".9" strokeDasharray="1.5 3" />
      <text
        x="80"
        y="92"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontSize="38"
        fill="url(#goldInk)"
        style={{ letterSpacing: '1px' }}
      >
        {letters[0]}
        <tspan fontSize="22" dy="-6" dx="1">&amp;</tspan>
        <tspan dy="6" dx="1">{letters[1]}</tspan>
      </text>
      <ellipse cx="58" cy="50" rx="18" ry="8" fill="#fff" opacity=".13" transform="rotate(-30 58 50)" />
    </svg>
  );
}
