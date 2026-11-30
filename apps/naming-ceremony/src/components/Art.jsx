import { motion } from 'framer-motion';

/** Golden cradle on a stand; `rocking` swings it gently. */
export function Cradle({ className = '', rocking = true }) {
  return (
    <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cradleGold" x1="0" x2="1">
          <stop offset="0%" stopColor="#8a6420" />
          <stop offset="40%" stopColor="#e9cf8c" />
          <stop offset="60%" stopColor="#f6e3b0" />
          <stop offset="100%" stopColor="#9c7428" />
        </linearGradient>
      </defs>
      {/* stand */}
      <path d="M40 210 L80 70 M200 210 L160 70" stroke="url(#cradleGold)" strokeWidth="6" strokeLinecap="round" />
      <path d="M30 210 H90 M150 210 H210" stroke="url(#cradleGold)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="80" cy="66" r="7" fill="url(#cradleGold)" />
      <circle cx="160" cy="66" r="7" fill="url(#cradleGold)" />
      <path d="M80 66 Q120 40 160 66" stroke="url(#cradleGold)" strokeWidth="4" fill="none" />
      <motion.g style={{ transformOrigin: '120px 50px' }} animate={rocking ? { rotate: [-5, 5, -5] } : { rotate: 0 }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M120 50 L80 100 M120 50 L160 100" stroke="#b8862e" strokeWidth="1.5" />
        {/* basket */}
        <path d="M60 100 Q120 190 180 100 Z" fill="url(#cradleGold)" />
        <path d="M60 100 H180" stroke="#8a6420" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${72 + i * 19} 104 Q${78 + i * 19} 130 ${84 + i * 16} 150`} stroke="#8a6420" strokeOpacity=".4" fill="none" />
        ))}
        <path d="M70 100 Q120 80 170 100" fill="#fffbf2" />
        <circle cx="120" cy="92" r="9" fill="#f7d1ba" />
        {/* flowers on rim */}
        {[64, 120, 176].map((x) => (
          <g key={x} transform={`translate(${x} 100)`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-5" rx="3" ry="5" transform={`rotate(${a})`} fill="#f7d1ba" />
            ))}
            <circle r="2" fill="#e2c27a" />
          </g>
        ))}
      </motion.g>
      {/* star above */}
      <motion.path
        d="M120 2 l4 10 11 1 -8 7 3 11 -10 -6 -10 6 3 -11 -8 -7 11 -1z"
        fill="#e2c27a"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        style={{ transformOrigin: '120px 16px' }}
      />
    </svg>
  );
}

/** Traditional corner motif (paisley + dots). */
export function Corner({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M4 4 H44 M4 4 V44" />
      <path d="M12 12 C30 12 36 22 30 32 C24 40 14 34 18 26 C21 20 28 22 26 27" />
      <circle cx="44" cy="4" r="2" fill="currentColor" />
      <circle cx="4" cy="44" r="2" fill="currentColor" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function Marigolds({ className = '' }) {
  return (
    <svg viewBox="0 0 300 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 4 Q150 40 300 4" stroke="#b8862e" strokeWidth="1" fill="none" />
      {Array.from({ length: 15 }, (_, i) => {
        const x = 10 + i * 20;
        const y = 4 + Math.sin((i / 14) * Math.PI) * 26;
        return <circle key={i} cx={x} cy={y} r="7" fill={i % 3 === 0 ? '#f6e7b8' : i % 3 === 1 ? '#f2b45a' : '#f7d1ba'} stroke="#b8862e" strokeOpacity=".3" />;
      })}
    </svg>
  );
}
