import { motion } from 'framer-motion';

/** Brass nilavilakku (traditional Kerala lamp). `lit` ignites the five wicks. */
export function Nilavilakku({ lit = false, className = '' }) {
  const wicks = [
    [52, 74],
    [68, 66],
    [100, 62],
    [132, 66],
    [148, 74],
  ];
  return (
    <svg viewBox="0 0 200 320" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="0" x2="1">
          <stop offset="0%" stopColor="#8a6420" />
          <stop offset="35%" stopColor="#e9c878" />
          <stop offset="55%" stopColor="#f6dea0" />
          <stop offset="100%" stopColor="#9c7428" />
        </linearGradient>
        <radialGradient id="flame" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#fffbe6" />
          <stop offset="40%" stopColor="#ffd36b" />
          <stop offset="100%" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* top finial */}
      <path d="M100 8 C108 22 108 34 100 42 C92 34 92 22 100 8Z" fill="url(#brass)" />
      <rect x="96" y="40" width="8" height="18" fill="url(#brass)" />
      {/* bowl */}
      <path d="M36 70 Q100 110 164 70 L156 84 Q100 118 44 84 Z" fill="url(#brass)" />
      <ellipse cx="100" cy="70" rx="64" ry="10" fill="#c9a04c" />
      {/* stem */}
      <path d="M92 104 L108 104 L112 150 Q120 160 112 170 L106 250 L94 250 L88 170 Q80 160 88 150 Z" fill="url(#brass)" />
      <ellipse cx="100" cy="160" rx="16" ry="6" fill="#c9a04c" />
      <ellipse cx="100" cy="206" rx="10" ry="4" fill="#c9a04c" />
      {/* base */}
      <path d="M60 300 Q100 240 140 300 Z" fill="url(#brass)" />
      <ellipse cx="100" cy="300" rx="46" ry="9" fill="#9c7428" />
      {/* wicks & flames */}
      {wicks.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 1} y={y - 6} width="2" height="6" fill="#5b3a1a" />
          <motion.path
            d={`M${x} ${y - 30} C${x + 7} ${y - 18} ${x + 6} ${y - 8} ${x} ${y - 5} C${x - 6} ${y - 8} ${x - 7} ${y - 18} ${x} ${y - 30}Z`}
            fill="url(#flame)"
            style={{ transformOrigin: `${x}px ${y - 5}px` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={lit ? { scale: [0, 1.25, 1], opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.6, delay: lit ? 0.15 + i * 0.12 : 0 }}
          />
          {lit && (
            <motion.path
              d={`M${x} ${y - 30} C${x + 7} ${y - 18} ${x + 6} ${y - 8} ${x} ${y - 5} C${x - 6} ${y - 8} ${x - 7} ${y - 18} ${x} ${y - 30}Z`}
              fill="url(#flame)"
              style={{ transformOrigin: `${x}px ${y - 5}px` }}
              animate={{ scaleY: [1, 1.12, 0.95, 1.08, 1], scaleX: [1, 0.92, 1.05, 0.96, 1] }}
              transition={{ duration: 1.6 + i * 0.1, repeat: Infinity }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Hanging brass temple bell. */
export function Bell({ className = '' }) {
  return (
    <svg viewBox="0 0 60 120" className={className} aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="40" stroke="#b88a2e" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="30" cy="44" r="5" fill="none" stroke="#b88a2e" strokeWidth="2" />
      <path d="M30 48 C16 50 14 70 12 92 L48 92 C46 70 44 50 30 48Z" fill="#d9b665" stroke="#9c7428" />
      <rect x="8" y="90" width="44" height="6" rx="3" fill="#b88a2e" />
      <circle cx="30" cy="104" r="5" fill="#9c7428" />
    </svg>
  );
}

/** Simple lotus mark used between headings. */
export function Lotus({ className = '' }) {
  return (
    <svg viewBox="0 0 80 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M40 36 C30 28 30 14 40 4 C50 14 50 28 40 36Z" fill="currentColor" fillOpacity=".15" />
      <path d="M40 36 C26 34 18 24 16 14 C28 16 36 24 40 36Z" />
      <path d="M40 36 C54 34 62 24 64 14 C52 16 44 24 40 36Z" />
      <path d="M40 36 C20 38 8 32 2 24 M40 36 C60 38 72 32 78 24" />
    </svg>
  );
}

/** A green banana leaf, drawn as the plate for the sadya menu. */
export function BananaLeaf({ className = '' }) {
  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="leafG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f8a4a" />
          <stop offset="50%" stopColor="#2f5d3a" />
          <stop offset="100%" stopColor="#3f7442" />
        </linearGradient>
      </defs>
      <path d="M10 130 C40 20 200 6 590 40 L590 220 C200 254 40 240 10 130Z" fill="url(#leafG)" />
      <path d="M10 130 C200 128 400 130 590 130" stroke="#a9cf8a" strokeWidth="3" fill="none" />
      {Array.from({ length: 28 }, (_, i) => (
        <path key={i} d={`M${30 + i * 20} 130 L${50 + i * 20} ${i % 2 ? 30 : 230}`} stroke="#6fa362" strokeOpacity=".35" strokeWidth="1" />
      ))}
    </svg>
  );
}

export function KasavuFrame({ children, className = '' }) {
  return (
    <div className={`relative bg-kasavu p-2 shadow-[0_20px_50px_-30px_rgba(74,53,32,.6)] ${className}`}>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 kasavu-band" />
      {children}
    </div>
  );
}
