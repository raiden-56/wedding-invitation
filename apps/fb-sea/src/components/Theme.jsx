import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Floaters, Img, burst } from '@wedding/shared';
import { party } from '../data/party.js';

const SEA = ['#1679a8', '#7fd3ea', '#ffc27a', '#ff8a7a', '#ffffff'];

export function Whale({ className = '' }) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden="true">
      <path d="M20 70 C20 36 60 22 96 26 C138 30 160 52 166 66 L186 48 C192 46 194 52 190 58 L178 76 L190 94 C194 100 188 104 182 100 L164 84 C150 102 116 112 78 108 C42 104 20 94 20 70Z" fill="#5ab4d9" />
      <path d="M26 78 C50 100 120 104 160 82 C150 100 116 110 78 106 C46 102 30 92 26 78Z" fill="#d9f1f6" />
      <circle cx="56" cy="58" r="5" fill="#0f3b53" />
      <circle cx="54" cy="56" r="1.6" fill="#fff" />
      <circle cx="46" cy="72" r="6" fill="#ff8a7a" opacity=".55" />
      <path d="M60 76 Q68 82 76 76" stroke="#0f3b53" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M90 24 C88 12 80 8 74 10 M90 24 C92 10 100 6 106 10 M90 24 V14" stroke="#7fd3ea" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Fish({ className = '', color = '#ffc27a' }) {
  return (
    <svg viewBox="0 0 60 36" className={className} aria-hidden="true">
      <path d="M6 18 C14 4 36 4 44 18 C36 32 14 32 6 18Z" fill={color} />
      <path d="M44 18 L58 6 L56 18 L58 30Z" fill={color} />
      <circle cx="16" cy="16" r="2.5" fill="#0f3b53" />
    </svg>
  );
}

export function Wave({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 50 C180 10 360 90 540 50 C720 10 900 90 1080 50 C1260 10 1350 40 1440 50 V100 H0Z" fill={color} />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex items-center gap-3">
      <span className="h-1 w-10 rounded-full bg-accent" />
      <Fish className="h-6" color="#1679a8" />
      <span className="h-1 w-10 rounded-full bg-accent" />
    </div>
  );
}

export function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => burst(SEA), 600);
    setTimeout(onOpen, 2200);
  };
  return (
    <motion.div className="ocean fixed inset-0 z-[80] overflow-hidden text-surface" exit={{ y: '-100%' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
      <div className="light-rays absolute inset-0" />
      <Floaters kind="bubbles" count={26} colors={['#ffffff', '#bfeaf7']} size={[10, 30]} />
      {[
        ['top-[18%]', 14, '#ffc27a'],
        ['top-[62%]', 18, '#ff8a7a'],
        ['top-[78%]', 11, '#a8e6cf'],
      ].map(([top, dur, c], i) => (
        <motion.div key={i} className={`absolute ${top} w-12`} initial={{ x: '-15vw' }} animate={{ x: '115vw' }} transition={{ duration: dur, repeat: Infinity, ease: 'linear', delay: i * 3 }}>
          <Fish color={c} className="-scale-x-100" />
        </motion.div>
      ))}
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="font-script text-3xl text-accent sm:text-4xl">Splish, splash…</p>
        <h1 className="mt-2 font-display text-5xl sm:text-7xl">{party.baby.name} is turning ONE!</h1>
        <motion.div className="my-8 w-56 sm:w-72" animate={open ? { y: 60, scale: 1.4, opacity: 0 } : { y: [0, -12, 0], rotate: [-2, 2, -2] }} transition={open ? { duration: 1 } : { duration: 4, repeat: Infinity }}>
          <Whale />
        </motion.div>
        <motion.button onClick={go} animate={open ? { opacity: 0 } : { opacity: 1 }} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} className="rounded-full bg-accent px-8 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-ink shadow-lg">
          Dive in!
        </motion.button>
      </div>
    </motion.div>
  );
}

export function Hero({ ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 30 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1, ease: EASE, delay: d } });
  return (
    <section id="top" className="ocean relative overflow-hidden pt-20 text-surface">
      <div className="light-rays absolute inset-0" />
      <Floaters kind="bubbles" count={16} colors={['#ffffff', '#bfeaf7']} size={[10, 26]} />
      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2">
        <motion.div {...show(0.2)} className="relative mx-auto w-full max-w-sm">
          <div className="aspect-square rounded-full bg-[#c9a35a] p-4 shadow-2xl ring-8 ring-[#e3c27e]">
            <div className="h-full w-full overflow-hidden rounded-full ring-4 ring-[#8a6a2c]">
              <Img src={party.hero.photo} alt={party.baby.name} priority sizes="(min-width: 768px) 40vw, 80vw" className="h-full w-full object-cover" />
            </div>
          </div>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <span key={i} className="absolute h-3 w-3 rounded-full bg-[#8a6a2c]" style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%` }} />;
          })}
          <motion.div className="absolute -bottom-10 -right-10 w-40" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
            <Whale />
          </motion.div>
        </motion.div>
        <div className="text-center md:text-left">
          <motion.p {...show(0.3)} className="font-script text-4xl text-accent">
            Ahoy, it’s a party!
          </motion.p>
          <motion.h1 {...show(0.45)} className="mt-3 font-display text-7xl leading-none sm:text-8xl">
            {party.baby.name}
          </motion.h1>
          <motion.p {...show(0.55)} className="font-display text-4xl">
            is turning
          </motion.p>
          <motion.p {...show(0.65)} className="font-display text-[8rem] leading-[0.9] text-accent [text-shadow:5px_5px_0_#0b4f72] sm:text-[10rem]">
            ONE
          </motion.p>
          <motion.p {...show(0.8)} className="mx-auto max-w-sm text-lg text-surface/90 md:mx-0">
            {party.hero.tagline}
          </motion.p>
        </div>
      </div>
      <Wave className="block h-14 w-full text-bg sm:h-20" />
    </section>
  );
}

export const art = {
  Divider,
  frame: 'rounded-full',
  floaters: { kind: 'bubbles', colors: ['#1679a8', '#7fd3ea'] },
  confetti: SEA,
  cake: { tiers: ['#1679a8', '#7fd3ea', '#f2fafc'], drip: '#ffffff', accent: '#ffc27a', frosting: '#ffffff', candle: ['#ff8a7a'] },
  navTheme: {
    bar: 'bg-deep/40 backdrop-blur-md',
    scrolled: '!bg-deep/95 shadow-lg',
    link: 'text-xs font-bold uppercase tracking-[0.16em] text-surface/90 hover:text-accent',
    active: '!text-accent',
    button: 'text-surface',
    overlay: 'ocean',
    overlayLink: 'font-display text-4xl text-surface',
  },
  brand: <span className="font-display text-2xl text-surface">🐳 {party.baby.name}</span>,
};
