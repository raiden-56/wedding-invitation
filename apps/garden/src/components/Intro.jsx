import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, dotDate } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Blossom, Foliage, Wreath } from './Botanicals.jsx';

const petals = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  delay: (i % 6) * 0.8,
  dur: 7 + (i % 5) * 1.5,
  size: 12 + (i % 4) * 5,
  drift: (i % 2 ? 1 : -1) * (30 + (i % 3) * 20),
}));

/** Two walls of foliage part like a garden gate when the wreath is touched. */
export default function Intro({ onOpen }) {
  const [open, setOpen] = useState(false);
  const { bride, groom, timeZone } = wedding;

  const begin = () => {
    if (open) return;
    setOpen(true);
    setTimeout(onOpen, 2000);
  };

  return (
    <motion.div className="fixed inset-0 z-[80] overflow-hidden bg-cream" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      {/* the gate */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
        animate={open ? { x: '-105%', rotate: -4 } : { x: 0, rotate: 0 }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.35 }}
        style={{ transformOrigin: 'left center' }}
      >
        <Foliage seed={3} className="h-full w-full" />
      </motion.div>
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
        animate={open ? { x: '105%', rotate: 4 } : { x: 0, rotate: 0 }}
        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.35 }}
        style={{ transformOrigin: 'right center' }}
      >
        <Foliage seed={7} className="h-full w-full" />
      </motion.div>

      {/* falling petals */}
      {petals.map((p, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute -top-10 z-10 text-blush"
          style={{ left: `${p.left}%`, width: p.size, height: p.size }}
          animate={{ y: ['0vh', '110vh'], x: [0, p.drift], rotate: [0, 260] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          <Blossom className="h-full w-full" />
        </motion.span>
      ))}

      {/* wreath */}
      <motion.div
        className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center"
        animate={open ? { opacity: 0, scale: 1.15 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <motion.button
          onClick={begin}
          aria-label="Open the garden gate"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="relative grid h-[min(86vw,420px)] w-[min(86vw,420px)] place-items-center rounded-full bg-cream/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,.5)] outline-none focus-visible:ring-2 focus-visible:ring-rose"
        >
          <Wreath className="absolute inset-0 h-full w-full animate-[spin_120s_linear_infinite]" />
          <span className="relative">
            <span className="eyebrow block text-sage">Together with their families</span>
            <span className="mt-3 block font-display text-4xl text-sage-deep sm:text-5xl">{bride.first}</span>
            <span className="block font-script text-4xl leading-none text-rose sm:text-5xl">&amp;</span>
            <span className="block font-display text-4xl text-sage-deep sm:text-5xl">{groom.first}</span>
            <span className="mt-3 block text-sm tracking-[0.3em] text-moss/70">{dotDate(mainEvent.start, timeZone)}</span>
          </span>
        </motion.button>
        <motion.p
          className="mt-8 rounded-full bg-cream/90 px-5 py-2 font-script text-2xl text-sage-deep sm:text-3xl"
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Touch the wreath to open the garden gate
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
