import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { wedding } from '../data/wedding.js';

/** Film-leader countdown 3 · 2 · 1, then a white flash into the premiere. */
export default function Intro({ onOpen }) {
  const [count, setCount] = useState(null);
  const { bride, groom, production } = wedding;

  const play = () => {
    if (count !== null) return;
    setCount(3);
    setTimeout(() => setCount(2), 900);
    setTimeout(() => setCount(1), 1800);
    setTimeout(() => setCount(0), 2700);
    setTimeout(onOpen, 3000);
  };

  return (
    <motion.div className="grain fixed inset-0 z-[80] overflow-hidden bg-ink text-paper" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <motion.div className="absolute inset-0 bg-white" initial={{ opacity: 0 }} animate={count === 0 ? { opacity: [0, 1, 0] } : { opacity: 0 }} transition={{ duration: 0.5 }} />
      {/* flicker */}
      <motion.div className="pointer-events-none absolute inset-0 bg-white/5" animate={{ opacity: [0, 0.6, 0, 0.3, 0] }} transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 1.7 }} />
      <div className="sprockets absolute inset-x-0 top-0" />
      <div className="sprockets absolute inset-x-0 bottom-0" />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          {count === null ? (
            <motion.div key="title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <p className="font-condensed text-lg tracking-[0.4em] text-mustard">{production} presents</p>
              <h1 className="poster-type mt-6 font-display text-6xl leading-none sm:text-8xl">
                {bride.first}
                <span className="block font-hindi text-4xl text-mustard [text-shadow:none] sm:text-5xl">❤ weds ❤</span>
                {groom.first}
              </h1>
              <p className="mt-6 font-hindi text-2xl text-pink">{wedding.hindiTagline}</p>
              <motion.button
                onClick={play}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="mx-auto mt-10 flex items-center gap-3 rounded-full bg-chilli px-8 py-4 font-condensed text-2xl tracking-[0.2em] text-paper shadow-[0_0_0_6px_rgba(226,167,46,.35)]"
              >
                <Play size={20} className="fill-paper" /> Start the show
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="leader" className="relative grid h-72 w-72 place-items-center sm:h-96 sm:w-96" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="100" cy="100" r="92" fill="none" stroke="#fbf3e2" strokeWidth="2" />
                <circle cx="100" cy="100" r="78" fill="none" stroke="#fbf3e2" strokeWidth="1" />
                <line x1="0" y1="100" x2="200" y2="100" stroke="#fbf3e2" strokeOpacity=".5" />
                <line x1="100" y1="0" x2="100" y2="200" stroke="#fbf3e2" strokeOpacity=".5" />
                <motion.path
                  key={count}
                  d="M100 100 L100 8 A92 92 0 1 1 99.9 8 Z"
                  fill="#e2a72e"
                  fillOpacity=".35"
                  initial={{ pathLength: 0, rotate: 0 }}
                  animate={{ rotate: 360 }}
                  style={{ transformOrigin: '100px 100px' }}
                  transition={{ duration: 0.9, ease: 'linear' }}
                />
              </svg>
              <AnimatePresence mode="popLayout">
                <motion.span key={count} initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="font-display text-[9rem] leading-none">
                  {count > 0 ? count : ''}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
