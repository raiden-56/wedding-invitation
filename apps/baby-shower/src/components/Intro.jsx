import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Envelope, Floaters, burst } from '@wedding/shared';
import { event } from '../data/event.js';
import { FloralSeal, Footprints } from './BabyArt.jsx';

export default function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => burst(['#f8d5e0', '#cfe4f5', '#d9ccf0', '#c9a45c']), 1100);
    setTimeout(onOpen, 2800);
  };
  return (
    <motion.div className="cotton fixed inset-0 z-[80] overflow-hidden bg-ivory" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 1, ease: EASE }}>
      <Floaters kind="petals" count={open ? 26 : 12} colors={['#f8d5e0', '#cfe4f5', '#d9ccf0']} size={[10, 16]} />
      <Floaters kind="sparkles" count={20} colors={['#c9a45c', '#f6e3a8']} size={[3, 6]} />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={open ? { opacity: 0 } : { opacity: 1, y: 0 }} transition={{ duration: 1.2 }} className="font-script text-5xl text-rose sm:text-6xl">
          {event.intro}
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={open ? { opacity: 0 } : { opacity: 1 }} transition={{ delay: 0.4 }} className="mt-3 font-serif text-2xl text-ink">
          {event.parents.mother} &amp; {event.parents.father}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 }} className="mt-10 w-[min(86vw,440px)]">
          <Envelope
            open={open}
            onSeal={go}
            sealLabel="Open your invitation"
            colors={{ back: '#f3d9e2', left: '#fbe6ec', right: '#f8e0e8', bottom: '#f5d7e1', flap: '#fdeef2', line: '#e8a5bb' }}
            seal={<FloralSeal />}
            card={
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-b from-sky/40 to-pink/40">
                <Footprints className="h-10 text-rose" />
                <p className="mt-2 font-script text-3xl text-ink">{event.ceremonyName}</p>
              </div>
            }
          />
        </motion.div>
        <motion.button
          onClick={go}
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          className="mt-12 rounded-full bg-ink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-ivory shadow-lg transition hover:bg-rose"
        >
          Open Your Invitation
        </motion.button>
      </div>
    </motion.div>
  );
}
