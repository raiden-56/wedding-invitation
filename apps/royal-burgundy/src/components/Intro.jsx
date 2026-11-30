import { useState } from 'react';
import { motion } from 'framer-motion';
import { dotDate } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Crest, GoldSeal, Mandala } from './Ornaments.jsx';
import { ease } from './ui.jsx';

function Door({ side, open }) {
  const left = side === 'left';
  return (
    <motion.div
      className={`velvet absolute top-0 h-full w-1/2 ${left ? 'left-0 origin-left' : 'right-0 origin-right'}`}
      style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
      animate={open ? { rotateY: left ? -108 : 108 } : { rotateY: 0 }}
      transition={{ duration: 2, ease: [0.65, 0, 0.35, 1], delay: open ? 0.55 : 0 }}
    >
      {/* panel frames */}
      <div className={`absolute inset-y-5 ${left ? 'left-5 right-3' : 'left-3 right-5'} border border-gold/40`} />
      <div className={`absolute inset-y-8 ${left ? 'left-8 right-6' : 'left-6 right-8'} border border-gold/20`} />
      {/* arched panel */}
      <svg viewBox="0 0 100 200" preserveAspectRatio="none" className={`absolute inset-y-[12%] ${left ? 'left-[14%] right-[12%]' : 'left-[12%] right-[14%]'} h-[76%] w-auto text-gold/35`} fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M2,198 L2,60 C2,36 24,22 40,14 C46,11 49,6 50,2 C51,6 54,11 60,14 C76,22 98,36 98,60 L98,198 Z" vectorEffect="non-scaling-stroke" />
        <path d="M10,190 L10,64 C10,44 28,32 42,24 C47,21 49,17 50,13 C51,17 53,21 58,24 C72,32 90,44 90,64 L90,190 Z" vectorEffect="non-scaling-stroke" strokeOpacity=".6" />
      </svg>
      {/* studs */}
      <div className={`absolute inset-y-[14%] ${left ? 'left-[22%] right-[20%]' : 'left-[20%] right-[22%]'} grid grid-cols-3 content-between justify-items-center opacity-60`}>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-gold-light to-gold-deep shadow-[0_1px_2px_rgba(0,0,0,.6)]" />
        ))}
      </div>
      {/* inner edge highlight */}
      <div className={`absolute inset-y-0 w-px bg-gold/60 ${left ? 'right-0' : 'left-0'}`} />
    </motion.div>
  );
}

const sparks = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 41) % 100,
  delay: (i % 9) * 0.7,
  dur: 8 + (i % 6) * 1.6,
  size: 1.5 + (i % 3),
}));

export default function Intro({ onOpen }) {
  const [open, setOpen] = useState(false);
  const { bride, groom, monogram, timeZone, city } = wedding;

  const begin = () => {
    if (open) return;
    setOpen(true);
    setTimeout(onOpen, 2700);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[80] overflow-hidden bg-wine-950"
      style={{ perspective: 2200 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease }}
    >
      {/* light that spills through the opening doors */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#fff1c9_0%,#d4af6a_25%,#5a0f1e_70%)]"
        initial={{ opacity: 0 }}
        animate={open ? { opacity: [0, 1, 0.9] } : { opacity: 0 }}
        transition={{ duration: 1.8, delay: 0.4 }}
      />

      <Door side="left" open={open} />
      <Door side="right" open={open} />

      {sparks.map((s, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute bottom-0 rounded-full bg-gold-light"
          style={{ left: `${s.left}%`, width: s.size, height: s.size, boxShadow: '0 0 6px #f0dcaa' }}
          animate={{ y: [0, -900], opacity: [0, 0.9, 0] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {/* centre content */}
      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        animate={open ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
      >
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease }}>
          <Crest letters={monogram} className="mx-auto h-20 w-20 text-gold sm:h-24 sm:w-24" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="label mt-6 text-gold/90"
        >
          The Royal Wedding of
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, ease, delay: 0.45 }}
          className="mt-4 font-display text-4xl leading-tight text-ivory sm:text-6xl"
        >
          {bride.first} <span className="font-script text-5xl normal-case text-gold sm:text-7xl">&amp;</span> {groom.first}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="mt-3 font-serif text-lg italic tracking-[0.25em] text-cream/80"
        >
          {dotDate(mainEvent.start, timeZone)} · {city.split(',')[0]}
        </motion.p>

        <div className="relative mt-10 grid place-items-center sm:mt-12">
          <Mandala className="pointer-events-none absolute h-64 w-64 animate-[spin_60s_linear_infinite] text-gold/30 sm:h-80 sm:w-80" />
          <motion.button
            type="button"
            onClick={begin}
            aria-label="Touch the seal to open the invitation"
            className="relative h-28 w-28 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-32 sm:w-32"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.06, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 1, ease, delay: 0.9 }}
          >
            <motion.span
              className="absolute -inset-3 rounded-full"
              animate={{ boxShadow: ['0 0 0px 0px rgba(240,220,170,.0)', '0 0 50px 8px rgba(240,220,170,.35)', '0 0 0px 0px rgba(240,220,170,0)'] }}
              transition={{ duration: 2.6, repeat: Infinity }}
            />
            <GoldSeal letters={monogram} className="relative h-full w-full" />
          </motion.button>
        </div>

        <motion.p
          className="mt-10 font-serif text-xl italic text-gold-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.4 }}
        >
          Touch the seal to begin
        </motion.p>
      </motion.div>

      {/* seal burst */}
      {open && (
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light"
          initial={{ scale: 0.2, opacity: 0.9 }}
          animate={{ scale: 9, opacity: 0 }}
          transition={{ duration: 1.3, ease }}
          style={{ filter: 'blur(20px)' }}
        />
      )}
    </motion.div>
  );
}
