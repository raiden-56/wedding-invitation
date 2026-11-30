import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, dotDate } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Moon, Starfield } from './Sky.jsx';

/** Night sky; touching the moon sends the stars streaking past and the sky opens from the centre. */
export default function Intro({ onOpen }) {
  const [open, setOpen] = useState(false);
  const { bride, groom, timeZone } = wedding;

  const begin = () => {
    if (open) return;
    setOpen(true);
    setTimeout(onOpen, 1900);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[80] overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#1c2550,#0b1026_70%)]"
      exit={{ clipPath: 'circle(0% at 50% 45%)', opacity: 0.6 }}
      initial={{ clipPath: 'circle(150% at 50% 45%)' }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
    >
      <Starfield className="absolute inset-0" density={0.0003} warp={open ? 1 : 0} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p initial={{ opacity: 0, letterSpacing: '0.2em' }} animate={{ opacity: 1, letterSpacing: '0.45em' }} transition={{ duration: 2, ease: EASE }} className="eyebrow text-mist">
          Written in the stars
        </motion.p>

        <motion.button
          onClick={begin}
          aria-label="Touch the moon to begin"
          className="relative my-10 grid h-44 w-44 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-56 sm:w-56"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={open ? { scale: 6, opacity: 0 } : { scale: 1, opacity: 1 }}
          whileHover={open ? {} : { scale: 1.05 }}
          transition={{ duration: open ? 1.6 : 1.6, ease: EASE }}
        >
          <motion.span
            className="absolute inset-0 rounded-full bg-gold/20 blur-3xl"
            animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <Moon phase="crescent" className="relative h-full w-full drop-shadow-[0_0_40px_rgba(232,201,135,.55)]" />
        </motion.button>

        <motion.div animate={open ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-thin text-5xl tracking-[0.12em] text-ivory sm:text-7xl">
            {bride.first} <span className="text-gold">&amp;</span> {groom.first}
          </h1>
          <p className="mt-4 font-display text-lg tracking-[0.35em] text-silver/80">{dotDate(mainEvent.start, timeZone)}</p>
          <motion.p className="mt-10 font-display text-lg text-gold/90" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 3, repeat: Infinity }}>
            Touch the moon to begin
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
}
