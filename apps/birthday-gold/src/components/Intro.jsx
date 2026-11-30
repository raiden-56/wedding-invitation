import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Floaters, GiftBox, fireworks } from '@wedding/shared';
import { birthday } from '../data/birthday.js';

export const GOLD_GIFT = { box: '#1e1e21', boxShade: '#000000', lid: '#2b2b30', ribbon: '#d4af6a', glow: '#f3e6c5' };
export const GOLD = ['#d4af6a', '#f3e6c5', '#9c7a3c', '#ffffff'];

export default function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => fireworks(GOLD, 1800), 600);
    setTimeout(onOpen, 2600);
  };
  return (
    <motion.div className="fixed inset-0 z-[80] overflow-hidden bg-onyx" exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: EASE }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(212,175,106,.18),transparent_60%)]" />
      <Floaters kind="sparkles" count={40} colors={GOLD} size={[2, 5]} />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        {birthday.intro.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, letterSpacing: '0.6em', filter: 'blur(8px)' }}
            animate={open ? { opacity: 0 } : { opacity: 1, letterSpacing: '0.18em', filter: 'blur(0px)' }}
            transition={{ duration: 1.8, ease: EASE, delay: open ? 0 : 0.3 + i * 0.6 }}
            className={`font-display text-xl sm:text-3xl ${i ? 'gold-foil' : 'text-pearl'}`}
          >
            {line}
          </motion.p>
        ))}
        <motion.button
          onClick={go}
          aria-label="Reveal the celebration"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1.2, delay: 1.4, ease: EASE }}
          className="my-10 h-52 w-52 sm:h-60 sm:w-60"
        >
          <GiftBox open={open} theme={GOLD_GIFT} className="h-full w-full drop-shadow-[0_0_40px_rgba(212,175,106,.35)]" />
        </motion.button>
        <motion.button
          onClick={go}
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ delay: 1.8 }}
          className="border border-gold/60 px-8 py-4 font-display text-xs tracking-[0.35em] text-gold transition hover:bg-gold hover:text-onyx"
        >
          Reveal The Celebration
        </motion.button>
      </div>
    </motion.div>
  );
}
