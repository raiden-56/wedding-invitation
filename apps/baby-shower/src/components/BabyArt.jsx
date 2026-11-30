import { motion } from 'framer-motion';

/** Soft, cute illustrations drawn in SVG so they stay crisp and recolourable. */

export function Teddy({ className = '' }) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      <circle cx="30" cy="30" r="16" fill="#e7c9a9" />
      <circle cx="90" cy="30" r="16" fill="#e7c9a9" />
      <circle cx="30" cy="30" r="8" fill="#f8d5e0" />
      <circle cx="90" cy="30" r="8" fill="#f8d5e0" />
      <ellipse cx="60" cy="98" rx="38" ry="30" fill="#e7c9a9" />
      <circle cx="60" cy="52" r="34" fill="#efd6bb" />
      <ellipse cx="60" cy="64" rx="14" ry="10" fill="#fbeee0" />
      <circle cx="48" cy="48" r="3.5" fill="#5a4a63" />
      <circle cx="72" cy="48" r="3.5" fill="#5a4a63" />
      <ellipse cx="60" cy="60" rx="4" ry="3" fill="#5a4a63" />
      <path d="M55 66 Q60 70 65 66" stroke="#5a4a63" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="42" cy="58" r="5" fill="#f8d5e0" opacity=".8" />
      <circle cx="78" cy="58" r="5" fill="#f8d5e0" opacity=".8" />
      <path d="M48 84 L60 92 L72 84 L60 80Z" fill="#7fa9cf" />
    </svg>
  );
}

/** Hanging nursery mobile with moon and stars that sways gently. */
export function Mobile({ className = '' }) {
  return (
    <motion.svg viewBox="0 0 200 160" className={className} animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '100px 0px' }} aria-hidden="true">
      <line x1="100" y1="0" x2="100" y2="24" stroke="#c9a45c" strokeWidth="1.5" />
      <path d="M30 26 Q100 14 170 26" stroke="#c9a45c" strokeWidth="2" fill="none" />
      {[
        [40, 70, 'moon'],
        [75, 95, 'star'],
        [125, 85, 'cloud'],
        [160, 65, 'star'],
      ].map(([x, y, k], i) => (
        <g key={i}>
          <line x1={x} y1="24" x2={x} y2={y - 14} stroke="#c9a45c" strokeWidth="1" />
          {k === 'moon' && <path d={`M${x + 10} ${y - 14} a16 16 0 1 0 0 30 a12 12 0 1 1 0 -30z`} fill="#f6e3a8" />}
          {k === 'star' && <path d={`M${x} ${y - 14} l4 9 10 1 -8 7 3 10 -9 -5 -9 5 3 -10 -8 -7 10 -1z`} fill={i === 1 ? '#f8d5e0' : '#cfe4f5'} />}
          {k === 'cloud' && <path d={`M${x - 16} ${y + 6} a8 8 0 0 1 4 -15 a11 11 0 0 1 21 -2 a8 8 0 0 1 7 17z`} fill="#d9ccf0" />}
        </g>
      ))}
    </motion.svg>
  );
}

export function Footprints({ className = '' }) {
  const foot = (x, y, r) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="0" cy="10" rx="9" ry="14" />
      {[-7, -3, 1, 5, 8].map((dx, i) => (
        <circle key={i} cx={dx} cy={-8 + Math.abs(dx) * 0.3} r={i === 0 ? 3.2 : 2.3} />
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 80 70" className={className} fill="currentColor" aria-hidden="true">
      {foot(24, 30, -12)}
      {foot(56, 36, 12)}
    </svg>
  );
}

export function FloralSprig({ className = '' }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <path d="M4 50 C40 40 80 40 116 50" stroke="#a9c3a0" strokeWidth="1.4" fill="none" />
      {[20, 46, 74, 100].map((x, i) => (
        <g key={x} transform={`translate(${x} ${44 - (i % 2) * 6})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-6" rx="4" ry="6" transform={`rotate(${a})`} fill={i % 2 ? '#cfe4f5' : '#f8d5e0'} />
          ))}
          <circle r="2.5" fill="#f6e3a8" />
        </g>
      ))}
    </svg>
  );
}

/** Round floral wax seal. */
export function FloralSeal() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_6px_8px_rgba(90,74,99,.35)]">
      <defs>
        <radialGradient id="bsSeal" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#f5c3d3" />
          <stop offset="60%" stopColor="#e8a5bb" />
          <stop offset="100%" stopColor="#b97590" />
        </radialGradient>
      </defs>
      <path d="M50 2 C60 6 64 2 72 8 C80 12 84 10 88 20 C94 28 98 32 96 42 C98 52 100 58 94 66 C92 76 88 80 80 86 C72 94 66 96 56 96 C46 100 40 96 30 92 C20 90 14 84 10 74 C4 66 2 60 4 50 C2 40 6 34 10 26 C14 16 22 12 30 8 C38 2 42 4 50 2Z" fill="url(#bsSeal)" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="#fff" strokeOpacity=".5" strokeDasharray="2 3" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="50" cy="38" rx="6" ry="11" transform={`rotate(${a} 50 50)`} fill="#fff" fillOpacity=".55" />
      ))}
      <circle cx="50" cy="50" r="6" fill="#f6e3a8" />
    </svg>
  );
}
