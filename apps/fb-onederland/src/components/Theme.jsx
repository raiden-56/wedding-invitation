import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Floaters, Img, burst } from '@wedding/shared';
import { party } from '../data/party.js';

const BANDS = ['#f28ab3', '#f8b26a', '#f8d878', '#a8e6cf', '#8fd3f4', '#c9b6f2'];

export function Rainbow({ className = '' }) {
  return (
    <svg viewBox="0 0 300 160" className={className} aria-hidden="true">
      {BANDS.map((c, i) => (
        <motion.path
          key={c}
          d={`M${20 + i * 14} 150 A${130 - i * 14} ${130 - i * 14} 0 0 1 ${280 - i * 14} 150`}
          stroke={c}
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: i * 0.12, ease: EASE }}
        />
      ))}
    </svg>
  );
}

export function Cloud({ className = '' }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <path d="M20 52 a16 16 0 0 1 4 -31 a22 22 0 0 1 40 -8 a18 18 0 0 1 32 10 a14 14 0 0 1 4 29 Z" fill="#ffffff" />
    </svg>
  );
}

export function AirBalloon({ className = '' }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true">
      <path d="M50 4 C20 4 6 28 6 48 C6 72 34 88 42 100 L58 100 C66 88 94 72 94 48 C94 28 80 4 50 4Z" fill="#f28ab3" />
      <path d="M50 4 C38 4 30 28 30 48 C30 72 42 88 46 100 L54 100 C58 88 70 72 70 48 C70 28 62 4 50 4Z" fill="#f8d878" />
      <path d="M50 4 C46 4 44 28 44 48 C44 72 48 90 50 100 C52 90 56 72 56 48 C56 28 54 4 50 4Z" fill="#8fd3f4" />
      <path d="M42 100 L44 116 M58 100 L56 116" stroke="#a07b5a" strokeWidth="2" />
      <rect x="40" y="114" width="20" height="16" rx="3" fill="#c58a5a" />
      <text x="50" y="58" textAnchor="middle" fontFamily="Baloo 2" fontWeight="700" fontSize="26" fill="#ffffff">1</text>
    </svg>
  );
}

export function Divider() {
  return <Rainbow className="h-10 w-20" />;
}

export function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => burst(BANDS), 600);
    setTimeout(onOpen, 2300);
  };
  return (
    <motion.div className="dreamsky fixed inset-0 z-[80] overflow-hidden" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      {[
        ['left-[5%] top-[12%] w-36', 40],
        ['right-[8%] top-[22%] w-28', 30],
        ['left-[15%] bottom-[18%] w-24', 50],
        ['right-[12%] bottom-[10%] w-40', 36],
      ].map(([cls, d], i) => (
        <motion.div key={i} className={`absolute ${cls}`} animate={{ x: [0, d, 0] }} transition={{ duration: 8 + i, repeat: Infinity, ease: 'easeInOut' }}>
          <Cloud />
        </motion.div>
      ))}
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <Rainbow className="absolute bottom-0 left-1/2 w-[min(92vw,620px)] -translate-x-1/2 opacity-60" />
        <p className="font-script text-4xl text-primary sm:text-5xl">Welcome to</p>
        <h1 className="font-display text-6xl font-bold text-ink sm:text-7xl">
          ONE<span className="text-primary">-</span>derland
        </h1>
        <motion.button
          onClick={go}
          aria-label="Float into ONE-derland"
          className="my-6 w-32 sm:w-40"
          animate={open ? { y: '-120vh', rotate: 6 } : { y: [0, -14, 0] }}
          transition={open ? { duration: 2, ease: [0.5, 0, 0.75, 0] } : { duration: 3, repeat: Infinity }}
        >
          <AirBalloon />
        </motion.button>
        <p className="font-display text-2xl text-ink">{party.baby.name} is turning one!</p>
        <motion.button onClick={go} animate={open ? { opacity: 0 } : { opacity: 1 }} whileHover={{ scale: 1.05 }} className="relative mt-6 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-surface shadow-lg">
          Float away with me
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Hero({ ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 24, scale: 0.95 }, animate: ready ? { opacity: 1, y: 0, scale: 1 } : {}, transition: { duration: 1, ease: EASE, delay: d } });
  return (
    <section id="top" className="dreamsky relative overflow-hidden pt-20">
      <Floaters kind="balloons" count={8} colors={BANDS} size={[24, 38]} />
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-5xl flex-col items-center justify-center px-5 py-14 text-center">
        <motion.div {...show(0.1)} className="relative w-full max-w-md">
          <Rainbow className="w-full" />
          <div className="absolute inset-x-[18%] top-[22%] aspect-square overflow-hidden rounded-full border-8 border-surface shadow-xl">
            <Img src={party.hero.photo} alt={party.baby.name} priority sizes="(min-width: 640px) 300px, 60vw" className="h-full w-full object-cover" />
          </div>
        </motion.div>
        <div className="mt-[30%] sm:mt-[26%]">
          <motion.p {...show(0.3)} className="font-script text-4xl text-primary sm:text-5xl">
            {party.baby.name} is turning
          </motion.p>
          <motion.p {...show(0.45)} className="font-display text-8xl font-bold leading-none sm:text-9xl">
            {'ONE'.split('').map((l, i) => (
              <span key={i} style={{ color: BANDS[i * 2] }}>
                {l}
              </span>
            ))}
          </motion.p>
          <motion.p {...show(0.6)} className="mx-auto mt-3 max-w-md text-lg text-ink/80">
            {party.hero.tagline}
          </motion.p>
        </div>
        <Cloud className="absolute -left-10 bottom-10 w-48 opacity-90" />
        <Cloud className="absolute -right-6 top-24 w-36 opacity-90" />
      </div>
    </section>
  );
}

export const art = {
  Divider,
  frame: 'rounded-[2.5rem]',
  floaters: { kind: 'balloons', colors: BANDS },
  confetti: BANDS,
  cake: { tiers: ['#f28ab3', '#c9b6f2', '#fff7fb'], drip: '#8fd3f4', accent: '#f8d878', frosting: '#ffffff', candle: ['#f8d878'] },
  brand: <span className="font-display text-2xl font-bold text-primary">{party.baby.name} ☁︎</span>,
};
