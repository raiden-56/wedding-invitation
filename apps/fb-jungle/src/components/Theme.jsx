import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Img, burst } from '@wedding/shared';
import { party } from '../data/party.js';

const LEAF = 'M0 0 C18 -22 18 -62 0 -92 C-18 -62 -18 -22 0 0Z';

/** A big tropical leaf with a midrib. */
function Leaf({ x, y, r, s, c }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={LEAF} fill={c} />
      <path d="M0 0 V-88" stroke="#ffffff" strokeOpacity=".25" strokeWidth="2" />
    </g>
  );
}

function LeafWall({ seed, className = '' }) {
  const leaves = useMemo(() => {
    let v = seed * 7919;
    const rnd = () => ((v = (v * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 70 }, () => ({ x: rnd() * 300, y: rnd() * 700 + 60, r: rnd() * 360, s: 0.7 + rnd() * 1.2, c: ['#2f5f2c', '#3e7b3a', '#5a9a46', '#7bb35b'][Math.floor(rnd() * 4)] }));
  }, [seed]);
  return (
    <svg viewBox="0 0 300 760" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <rect width="300" height="760" fill="#24481f" />
      {leaves.map((l, i) => (
        <Leaf key={i} {...l} />
      ))}
    </svg>
  );
}

export function Lion({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <circle key={i} cx={60 + Math.cos(a) * 38} cy={62 + Math.sin(a) * 38} r="16" fill="#d9862b" />;
      })}
      <circle cx="60" cy="62" r="36" fill="#f4b942" />
      <circle cx="34" cy="36" r="9" fill="#f4b942" />
      <circle cx="86" cy="36" r="9" fill="#f4b942" />
      <circle cx="48" cy="56" r="4" fill="#2b3a1f" />
      <circle cx="72" cy="56" r="4" fill="#2b3a1f" />
      <ellipse cx="60" cy="72" rx="14" ry="10" fill="#fde6b0" />
      <path d="M55 68 L65 68 L60 74Z" fill="#7a4a1e" />
      <path d="M60 74 Q54 80 50 77 M60 74 Q66 80 70 77" stroke="#7a4a1e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="68" r="5" fill="#f6a27b" opacity=".6" />
      <circle cx="80" cy="68" r="5" fill="#f6a27b" opacity=".6" />
    </svg>
  );
}

export function Elephant({ className = '' }) {
  return (
    <svg viewBox="0 0 140 110" className={className} aria-hidden="true">
      <ellipse cx="78" cy="66" rx="44" ry="32" fill="#9fb3c8" />
      <circle cx="42" cy="48" r="26" fill="#9fb3c8" />
      <ellipse cx="58" cy="44" rx="16" ry="22" fill="#b9c9da" />
      <path d="M22 54 C10 62 12 84 24 92 C28 94 30 90 27 87 C20 80 22 68 30 62Z" fill="#9fb3c8" />
      <circle cx="36" cy="42" r="3.5" fill="#2b3a1f" />
      <rect x="54" y="88" width="14" height="18" rx="5" fill="#9fb3c8" />
      <rect x="92" y="88" width="14" height="18" rx="5" fill="#9fb3c8" />
      <circle cx="30" cy="52" r="4" fill="#f6a27b" opacity=".6" />
    </svg>
  );
}

export function Divider() {
  return (
    <svg viewBox="0 0 160 30" className="h-8 w-40" aria-hidden="true">
      <path d="M0 18 H58 M102 18 H160" stroke="#3e7b3a" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
      {[66, 80, 94].map((x, i) => (
        <g key={x} transform={`translate(${x} 22) rotate(${(i - 1) * 25}) scale(.16)`}>
          <path d={LEAF} fill={i === 1 ? '#f4b942' : '#3e7b3a'} />
        </g>
      ))}
    </svg>
  );
}

export function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => burst(['#f4b942', '#3e7b3a', '#d9862b', '#ffffff']), 700);
    setTimeout(onOpen, 2200);
  };
  return (
    <motion.div className="sunny fixed inset-0 z-[80] overflow-hidden" exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      <motion.div className="absolute inset-y-0 left-0 w-1/2" animate={open ? { x: '-110%', rotate: -6 } : { x: 0 }} transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}>
        <LeafWall seed={2} className="h-full w-full" />
      </motion.div>
      <motion.div className="absolute inset-y-0 right-0 w-1/2" animate={open ? { x: '110%', rotate: 6 } : { x: 0 }} transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}>
        <LeafWall seed={5} className="h-full w-full" />
      </motion.div>
      <motion.div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center" animate={open ? { opacity: 0, scale: 0.9 } : { opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="rounded-[2.5rem] bg-bg/95 px-8 py-10 shadow-2xl sm:px-14">
          <motion.div animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 2.5, repeat: Infinity }} className="mx-auto w-28">
            <Lion />
          </motion.div>
          <p className="mt-2 font-script text-4xl text-primary">Roar! Our little cub is turning</p>
          <p className="font-display text-8xl leading-none text-accent [text-shadow:4px_4px_0_#3e7b3a]">ONE</p>
          <h1 className="mt-2 font-display text-4xl text-ink">{party.baby.name}</h1>
          <motion.button onClick={go} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} className="mt-6 rounded-full bg-primary px-8 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-surface shadow-lg">
            Enter the jungle
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero({ ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { type: 'spring', stiffness: 110, damping: 14, delay: d } });
  return (
    <section id="top" className="sunny relative overflow-hidden pt-20">
      <svg viewBox="0 0 300 760" className="pointer-events-none absolute -left-16 top-0 h-[70%] opacity-90" aria-hidden="true">
        {[[60, 260, 30, 1.6, '#3e7b3a'], [20, 420, 70, 1.4, '#5a9a46'], [90, 520, 110, 1.2, '#2f5f2c']].map(([x, y, r, s, c], i) => (
          <Leaf key={i} x={x} y={y} r={r} s={s} c={c} />
        ))}
      </svg>
      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2">
        <div className="text-center md:text-left">
          <motion.p {...show(0.2)} className="font-script text-4xl text-primary">
            Welcome to the jungle!
          </motion.p>
          <motion.h1 {...show(0.35)} className="mt-2 font-display text-7xl leading-none text-ink sm:text-8xl">
            {party.baby.name}
          </motion.h1>
          <motion.p {...show(0.5)} className="font-display text-4xl text-primary">
            is a
          </motion.p>
          <motion.p {...show(0.6)} className="font-display text-[8rem] leading-[0.85] text-accent [text-shadow:6px_6px_0_#3e7b3a] sm:text-[10rem]">
            WILD ONE
          </motion.p>
          <motion.p {...show(0.75)} className="mx-auto mt-4 max-w-sm text-lg text-ink/80 md:mx-0">
            {party.hero.tagline}
          </motion.p>
        </div>
        <motion.div {...show(0.3)} className="relative mx-auto w-full max-w-sm">
          <div className="aspect-[4/5] overflow-hidden rounded-[45%_55%_50%_50%/55%_45%_55%_45%] border-[10px] border-surface shadow-2xl">
            <Img src={party.hero.photo} alt={party.baby.name} priority sizes="(min-width: 768px) 40vw, 85vw" className="h-full w-full object-cover" />
          </div>
          <motion.div className="absolute -bottom-6 -left-8 w-28 sm:w-32" animate={{ y: [0, -8, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
            <Lion />
          </motion.div>
          <motion.div className="absolute -right-8 -top-6 w-32 sm:w-40" animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 3, repeat: Infinity }}>
            <Elephant />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export const art = {
  Divider,
  frame: 'rounded-[40%_60%_55%_45%/50%_45%_55%_50%]',
  floaters: { kind: 'balloons', colors: ['#f4b942', '#3e7b3a', '#d9862b', '#9fb3c8'] },
  confetti: ['#f4b942', '#3e7b3a', '#d9862b', '#9fb3c8', '#ffffff'],
  cake: { tiers: ['#3e7b3a', '#f4b942', '#fbf6e9'], drip: '#7bb35b', accent: '#d9862b', frosting: '#ffffff', candle: ['#d9862b'] },
  brand: (
    <span className="flex items-center gap-2 font-display text-2xl text-primary">
      <Lion className="h-8 w-8" /> {party.baby.name}
    </span>
  ),
};
