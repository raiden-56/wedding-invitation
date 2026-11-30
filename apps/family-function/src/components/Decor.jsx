import { motion } from 'framer-motion';

/** Occasion-specific ornaments, all drawn with the theme's CSS colours. */

function Toran({ className }) {
  return (
    <svg viewBox="0 0 600 90" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 6 H600" stroke="var(--c-primary)" strokeWidth="3" />
      {Array.from({ length: 30 }, (_, i) => {
        const x = 10 + i * 20;
        return (
          <g key={i}>
            <circle cx={x} cy="14" r="7" fill={i % 2 ? 'var(--c-accent)' : '#f29d38'} />
            {i % 3 === 0 && <path d={`M${x} 20 C${x - 8} 40 ${x - 4} 60 ${x} 74 C${x + 4} 60 ${x + 8} 40 ${x} 20Z`} fill="#4f7d3c" />}
            {i % 3 === 0 && <circle cx={x} cy="80" r="4" fill="var(--c-accent)" />}
          </g>
        );
      })}
    </svg>
  );
}

function Rings({ className }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden="true">
      <circle cx="46" cy="46" r="26" stroke="var(--c-accent)" strokeWidth="5" />
      <circle cx="74" cy="46" r="26" stroke="var(--c-primary)" strokeWidth="5" />
      <path d="M40 18 L46 8 L52 18 L46 22Z" fill="var(--c-surface)" stroke="var(--c-accent)" strokeWidth="2" />
    </svg>
  );
}

function Floral({ className }) {
  return (
    <svg viewBox="0 0 200 60" className={className} aria-hidden="true">
      <path d="M0 40 C60 20 140 20 200 40" stroke="var(--c-accent)" strokeWidth="1.2" fill="none" />
      {[30, 70, 100, 130, 170].map((x, i) => (
        <g key={x} transform={`translate(${x} ${32 - (i % 2) * 6})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="4.5" ry="7" transform={`rotate(${a})`} fill={i % 2 ? 'var(--c-soft)' : 'var(--c-accent)'} opacity=".85" />
          ))}
          <circle r="2.6" fill="var(--c-primary)" />
        </g>
      ))}
    </svg>
  );
}

function Baby({ className }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden="true">
      <circle cx="40" cy="28" r="10" fill="var(--c-soft)" />
      <circle cx="80" cy="44" r="24" fill="var(--c-soft)" />
      <circle cx="62" cy="24" r="9" fill="var(--c-soft)" />
      <circle cx="98" cy="24" r="9" fill="var(--c-soft)" />
      <circle cx="72" cy="42" r="3" fill="var(--c-text)" />
      <circle cx="88" cy="42" r="3" fill="var(--c-text)" />
      <path d="M74 52 Q80 57 86 52" stroke="var(--c-text)" strokeWidth="2" fill="none" />
      <path d="M128 16 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill="var(--c-accent)" />
      <path d="M24 56 a10 10 0 1 0 0 18 a7 7 0 1 1 0 -18z" fill="var(--c-primary)" opacity=".6" />
    </svg>
  );
}

function Cradle({ className }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      <path d="M30 105 L55 30 M130 105 L105 30 M55 30 Q80 14 105 30" stroke="var(--c-primary)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <motion.g style={{ transformOrigin: '80px 24px' }} animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M80 24 L56 54 M80 24 L104 54" stroke="var(--c-primary)" strokeWidth="1" />
        <path d="M44 54 Q80 112 116 54Z" fill="var(--c-accent)" />
        <path d="M44 54 H116" stroke="var(--c-primary)" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}

function Balloons({ className }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      {[
        [50, 40, 'var(--c-primary)'],
        [80, 30, 'var(--c-accent)'],
        [110, 42, '#5ab9ea'],
      ].map(([x, y, c], i) => (
        <motion.g key={i} animate={{ y: [0, -6, 0] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity }}>
          <ellipse cx={x} cy={y} rx="16" ry="20" fill={c} />
          <path d={`M${x} ${y + 20} C${x - 6} ${y + 40} ${x + 6} ${y + 55} 80 105`} stroke={c} fill="none" opacity=".6" />
        </motion.g>
      ))}
    </svg>
  );
}

const MAP = { toran: Toran, rings: Rings, floral: Floral, baby: Baby, cradle: Cradle, balloons: Balloons };

export function Decor({ kind, className = '' }) {
  const C = MAP[kind] || Floral;
  return <C className={className} />;
}
