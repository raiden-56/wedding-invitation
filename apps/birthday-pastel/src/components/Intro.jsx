import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import { EASE, Floaters, GiftBox, burst } from '@wedding/shared';
import { birthday } from '../data/birthday.js';

const GIFT = { box: '#f9d3df', boxShade: '#e59ab2', lid: '#fbe2ea', ribbon: '#c9a45c', glow: '#fff1c9' };

/** Glowing gift box → opens with confetti → reveals the name → hands over to the site. */
export default function Intro({ onOpen, onStart }) {
  const [stage, setStage] = useState('closed'); // closed | open | name

  const open = () => {
    if (stage !== 'closed') return;
    setStage('open');
    onStart?.(); // music may only start after a user gesture
    setTimeout(() => burst(['#f9d3df', '#d9c8f0', '#c9a45c', '#ffffff']), 500);
    setTimeout(() => setStage('name'), 1100);
    setTimeout(onOpen, 3600);
  };

  return (
    <motion.div className="dreamy fixed inset-0 z-[80] overflow-hidden bg-cream" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 1, ease: EASE }}>
      <Floaters kind="sparkles" count={26} colors={['#c9a45c', '#f2dca6', '#e59ab2', '#9b86c9']} size={[3, 7]} />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          {stage !== 'name' ? (
            <motion.div key="gift" className="flex flex-col items-center" exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.5 }}>
              <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE }} className="max-w-md font-serif text-3xl italic leading-snug text-plum sm:text-4xl">
                {birthday.intro}
              </motion.p>
              <motion.button
                onClick={open}
                aria-label="Open your surprise"
                whileHover={{ scale: 1.04, rotate: -2 }}
                whileTap={{ scale: 0.96 }}
                animate={stage === 'closed' ? { y: [0, -8, 0] } : { y: 0 }}
                transition={stage === 'closed' ? { duration: 3, repeat: Infinity } : {}}
                className="my-10 h-56 w-56 sm:h-64 sm:w-64"
              >
                <GiftBox open={stage === 'open'} theme={GIFT} className="h-full w-full" />
              </motion.button>
              <motion.button
                onClick={open}
                initial={{ opacity: 0 }}
                animate={{ opacity: stage === 'closed' ? 1 : 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.2em] text-cream shadow-[0_12px_30px_-10px_rgba(77,58,82,.6)] transition hover:bg-rose"
              >
                <Gift size={16} /> Open Your Surprise
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="name" initial={{ opacity: 0, scale: 0.7, filter: 'blur(12px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.2, ease: EASE }}>
              <p className="eyebrow text-lavender">It’s all for you</p>
              <h1 className="shimmer-text mt-4 font-script text-8xl sm:text-9xl">{birthday.name}</h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
