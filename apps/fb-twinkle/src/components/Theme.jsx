import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Floaters, Img, burst } from '@wedding/shared';
import { party } from '../data/party.js';

const STAR = 'M12 0 l3.1 7.6 8.2.6 -6.3 5.3 2 8 -7-4.4 -7 4.4 2-8 -6.3-5.3 8.2-.6z';

export function Star({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex items-center gap-2 text-accent">
      <span className="h-px w-12 bg-accent/60" />
      <Star className="h-3 w-3" />
      <Star className="h-5 w-5" />
      <Star className="h-3 w-3" />
      <span className="h-px w-12 bg-accent/60" />
    </div>
  );
}

function Moon({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M62 8 A42 42 0 1 0 92 70 A34 34 0 1 1 62 8Z" fill="#f2c75c" />
      <circle cx="40" cy="56" r="4" fill="#e0b247" />
      <circle cx="30" cy="38" r="2.5" fill="#e0b247" />
    </svg>
  );
}

/** The number one, drawn as a constellation that lights up star by star. */
function ConstellationOne({ lit }) {
  const pts = [
    [40, 30],
    [58, 14],
    [58, 40],
    [58, 66],
    [58, 92],
    [40, 108],
    [76, 108],
  ];
  const path = 'M40 30 L58 14 L58 40 L58 66 L58 92 L58 108 M40 108 L76 108';
  return (
    <svg viewBox="0 0 116 122" className="h-48 w-48 sm:h-56 sm:w-56" aria-hidden="true">
      <motion.path d={path} stroke="#f2c75c" strokeWidth="1.2" fill="none" strokeDasharray="3 4" initial={{ pathLength: 0 }} animate={{ pathLength: lit ? 1 : 0.15 }} transition={{ duration: 1.4 }} />
      {pts.map(([x, y], i) => (
        <motion.g key={i} style={{ transformOrigin: `${x}px ${y}px` }} animate={lit ? { scale: [1, 1.8, 1.2], opacity: 1 } : { scale: 1, opacity: [0.4, 1, 0.4] }} transition={lit ? { delay: i * 0.12, duration: 0.6 } : { duration: 2, repeat: Infinity, delay: i * 0.2 }}>
          <path d={STAR} transform={`translate(${x - 6} ${y - 6}) scale(.5)`} fill="#fff6d6" />
        </motion.g>
      ))}
    </svg>
  );
}

export function Intro({ onOpen, onStart }) {
  const [lit, setLit] = useState(false);
  const go = () => {
    if (lit) return;
    setLit(true);
    onStart?.();
    setTimeout(() => burst(['#f2c75c', '#fff6d6', '#e7e9f7', '#ffffff']), 800);
    setTimeout(onOpen, 2600);
  };
  return (
    <motion.div className="starry-sky fixed inset-0 z-[80] overflow-hidden text-surface" exit={{ opacity: 0, y: '-8%' }} transition={{ duration: 1, ease: EASE }}>
      <Floaters kind="sparkles" count={40} colors={['#ffffff', '#f2c75c']} size={[2, 5]} />
      <motion.div className="absolute right-[10%] top-[8%] w-20 sm:w-28" animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity }}>
        <Moon />
      </motion.div>
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="font-script text-4xl text-accent sm:text-5xl">Twinkle, twinkle, little star…</p>
        <p className="mt-2 font-display text-xl text-surface/90 sm:text-2xl">someone special is turning</p>
        <ConstellationOne lit={lit} />
        <h1 className="font-display text-5xl font-semibold tracking-wide sm:text-6xl">{party.baby.name}</h1>
        <motion.button
          onClick={go}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={lit ? { opacity: 0 } : { opacity: 1, boxShadow: ['0 0 0 0 rgba(242,199,92,.6)', '0 0 0 16px rgba(242,199,92,0)'] }}
          transition={lit ? {} : { duration: 1.8, repeat: Infinity }}
          className="mt-10 rounded-full bg-accent px-8 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-night"
        >
          Light up the stars
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Hero({ ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1, ease: EASE, delay: d } });
  return (
    <section id="top" className="starry-sky relative overflow-hidden pt-20 text-surface">
      <Floaters kind="stars" count={18} colors={['#f2c75c', '#ffffff', '#c9cff5']} size={[8, 16]} />
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p {...show(0.2)} className="text-xs font-extrabold uppercase tracking-[0.35em] text-accent">
            You’re invited to a starry first birthday
          </motion.p>
          <motion.h1 {...show(0.35)} className="mt-4 font-display text-6xl font-semibold leading-none sm:text-7xl">
            {party.baby.name}
            <span className="mt-2 block text-3xl font-medium text-surface/85 sm:text-4xl">is turning</span>
          </motion.h1>
          <motion.p {...show(0.5)} className="font-display text-[9rem] font-semibold leading-none text-accent drop-shadow-[0_0_30px_rgba(242,199,92,.5)] sm:text-[11rem]">
            ONE
          </motion.p>
          <motion.p {...show(0.65)} className="mx-auto max-w-sm font-script text-3xl text-surface/90 md:mx-0">
            {party.hero.tagline}
          </motion.p>
        </div>
        <motion.div {...show(0.3)} className="relative order-1 mx-auto w-full max-w-sm md:order-2">
          <div className="aspect-square overflow-hidden rounded-full border-[10px] border-accent/80 shadow-[0_0_80px_rgba(242,199,92,.35)]">
            <Img src={party.hero.photo} alt={party.baby.name} priority sizes="(min-width: 768px) 40vw, 80vw" className="h-full w-full object-cover" />
          </div>
          {[0, 60, 120, 180, 240, 300].map((a, i) => {
            const r = (a * Math.PI) / 180;
            return (
              <span key={a} className="absolute -ml-3 -mt-3" style={{ left: `${50 + Math.cos(r) * 56}%`, top: `${50 + Math.sin(r) * 56}%` }}>
                <motion.span className="block text-accent" animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}>
                  <Star className="h-6 w-6" />
                </motion.span>
              </span>
            );
          })}
        </motion.div>
      </div>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-16 w-full text-bg sm:h-24" aria-hidden="true">
        <path d="M0 80 C120 40 240 40 360 70 C480 100 600 100 720 70 C840 40 960 40 1080 70 C1200 100 1320 100 1440 70 V120 H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}

export const art = {
  Divider,
  frame: 'rounded-full',
  floaters: { kind: 'stars', colors: ['#f2c75c', '#c9cff5', '#2e3a7b'] },
  confetti: ['#f2c75c', '#2e3a7b', '#c9cff5', '#ffffff'],
  cake: { tiers: ['#2e3a7b', '#c9cff5', '#ffffff'], drip: '#f2c75c', accent: '#f2c75c', frosting: '#ffffff', candle: ['#f2c75c'] },
  navTheme: {
    bar: 'bg-night/70 backdrop-blur-md',
    scrolled: '!bg-night/95 shadow-lg',
    link: 'text-xs font-bold uppercase tracking-[0.16em] text-surface/85 hover:text-accent',
    active: '!text-accent',
    button: 'text-surface',
    overlay: 'starry-sky',
    overlayLink: 'font-display text-4xl text-surface',
  },
  brand: (
    <span className="flex items-center gap-2 font-display text-2xl font-semibold text-surface">
      <Star className="h-5 w-5 text-accent" /> {party.baby.name}
    </span>
  ),
};
