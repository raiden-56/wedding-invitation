import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Floaters, burst } from '@wedding/shared';
import { event } from '../data/event.js';
import { Corner, Cradle } from './Art.jsx';

/** An ornate invitation card whose two halves open like palace doors. */
export default function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => burst(['#e2c27a', '#f6e7b8', '#f7d1ba', '#cfe4f5']), 700);
    setTimeout(onOpen, 2400);
  };

  const half = (side) => (
    <motion.div
      className={`absolute inset-y-0 w-1/2 bg-ivory ${side === 'left' ? 'left-0 origin-left' : 'right-0 origin-right'}`}
      animate={open ? { rotateY: side === 'left' ? -105 : 105 } : { rotateY: 0 }}
      transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
      style={{ backfaceVisibility: 'hidden' }}
    >
      <div className={`ornate absolute inset-4 sm:inset-6 ${side === 'left' ? 'right-0 rounded-l-[2rem]' : 'left-0 rounded-r-[2rem]'}`} />
      <Corner className={`absolute top-8 h-14 text-gold sm:top-10 sm:h-20 ${side === 'left' ? 'left-8 sm:left-10' : 'right-8 -scale-x-100 sm:right-10'}`} />
      <Corner className={`absolute bottom-8 h-14 text-gold sm:bottom-10 sm:h-20 ${side === 'left' ? 'left-8 -scale-y-100 sm:left-10' : 'right-8 -scale-100 sm:right-10'}`} />
    </motion.div>
  );

  return (
    <motion.div className="fixed inset-0 z-[80] overflow-hidden bg-[#f3e4c4]" style={{ perspective: 2000 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <div className="sunrise absolute inset-0" />
      {half('left')}
      {half('right')}
      <Floaters kind="stars" count={14} colors={['#e2c27a', '#f6e7b8']} size={[8, 14]} />
      <motion.div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center" animate={open ? { opacity: 0, scale: 0.95 } : { opacity: 1 }} transition={{ duration: 0.5 }}>
        <p className="font-deva text-lg text-gold">{event.invocation}</p>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="mt-4 font-script text-5xl text-bark sm:text-6xl">
          {event.intro}
        </motion.p>
        <motion.button onClick={go} aria-label="Open the invitation" whileHover={{ scale: 1.04 }} className="mt-6 h-48 w-52 sm:h-56 sm:w-60">
          <Cradle className="h-full w-full drop-shadow-[0_20px_30px_rgba(75,58,38,.25)]" />
        </motion.button>
        <p className="eyebrow mt-2 text-gold">{event.ceremonyName}</p>
        <button onClick={go} className="mt-6 border border-gold bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-ivory transition hover:bg-bark">
          Open The Invitation
        </button>
      </motion.div>
    </motion.div>
  );
}
