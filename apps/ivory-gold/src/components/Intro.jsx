import { useState } from 'react';
import { motion } from 'framer-motion';
import { dotDate } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { FloralCorner, WaxSeal } from './Ornaments.jsx';
import { ease } from './ui.jsx';

const dust = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i % 7) * 0.9,
  dur: 9 + (i % 5) * 2,
  size: 2 + (i % 3),
}));

/**
 * Cover screen: an ivory envelope sealed with wax.
 * Touching the seal breaks it, lifts the flap, slides the card out, then hands over to the site.
 */
export default function Intro({ onOpen }) {
  const [opened, setOpened] = useState(false);
  const { bride, groom, monogram, ceremony, timeZone } = wedding;

  const open = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(onOpen, 2500);
  };

  return (
    <motion.div
      className="paper-cream fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden px-6"
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
      transition={{ duration: 1.1, ease }}
    >
      {/* corners */}
      <FloralCorner className="pointer-events-none absolute left-3 top-3 w-28 text-gold/70 sm:w-44" />
      <FloralCorner className="pointer-events-none absolute right-3 top-3 w-28 -scale-x-100 text-gold/70 sm:w-44" />
      <FloralCorner className="pointer-events-none absolute bottom-3 left-3 w-28 -scale-y-100 text-gold/70 sm:w-44" />
      <FloralCorner className="pointer-events-none absolute bottom-3 right-3 w-28 -scale-100 text-gold/70 sm:w-44" />

      {/* floating gold dust */}
      {dust.map((d, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute bottom-[-10px] rounded-full bg-champagne/60"
          style={{ left: `${d.left}%`, width: d.size, height: d.size }}
          animate={{ y: [0, -window.innerHeight - 40], opacity: [0, 0.9, 0] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <motion.div
        className="relative z-10 text-center"
        animate={opened ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.42em' }}
          transition={{ duration: 1.6, ease }}
          className="eyebrow text-gold"
        >
          The wedding of
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease, delay: 0.2 }}
          className="mt-4 font-serif text-5xl font-light leading-none text-ink sm:text-7xl"
        >
          {bride.first} <span className="font-script text-4xl text-gold sm:text-6xl">&amp;</span> {groom.first}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-4 font-serif text-lg tracking-[0.3em] text-umber"
        >
          {dotDate(ceremony.start, timeZone)}
        </motion.p>
      </motion.div>

      {/* Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1.5 }}
        animate={opened ? { opacity: 1, y: 30, rotate: 0, scale: 1.04 } : { opacity: 1, y: 0, rotate: -1.5 }}
        transition={{ duration: 1.2, ease, delay: opened ? 0 : 0.5 }}
        className="relative mt-10 aspect-[3/2] w-[min(86vw,460px)] sm:mt-12"
        style={{ perspective: 1400 }}
      >
        {/* back of envelope */}
        <div className="absolute inset-0 rounded-[3px] bg-[#e6d8c0] shadow-[0_40px_80px_-30px_rgba(91,70,54,.55)]" />

        {/* the card that slides out */}
        <motion.div
          className="absolute inset-x-[6%] top-[5%] z-10 flex h-[90%] flex-col items-center justify-center rounded-[2px] bg-ivory text-center shadow-md frame"
          animate={opened ? { y: '-62%' } : { y: 0 }}
          transition={{ duration: 1.1, ease, delay: opened ? 0.95 : 0 }}
        >
          <p className="eyebrow text-gold">You are invited</p>
          <p className="mt-2 font-script text-3xl text-umber sm:text-4xl">
            {monogram[0]} &amp; {monogram[1]}
          </p>
        </motion.div>

        {/* front pocket */}
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full" aria-hidden="true">
          <path d="M0 0 L150 112 L0 200 Z" fill="#eee3d0" />
          <path d="M300 0 L150 112 L300 200 Z" fill="#ebdfca" />
          <path d="M0 200 L150 98 L300 200 Z" fill="#e8dbc4" />
          <path d="M0 200 L150 98 L300 200" fill="none" stroke="#cdb894" strokeWidth=".6" />
          <rect x=".5" y=".5" width="299" height="199" fill="none" stroke="#d6c39f" strokeWidth=".8" />
        </svg>

        {/* flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[60%] origin-top"
          style={{ transformStyle: 'preserve-3d', zIndex: 30 }}
          animate={opened ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 30 }}
          transition={{ rotateX: { duration: 0.9, ease, delay: 0.3 }, zIndex: { delay: 0.75, duration: 0 } }}
        >
          <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_6px_6px_rgba(91,70,54,.18)]" aria-hidden="true">
            <path d="M0 0 L300 0 L150 120 Z" fill="#f1e8d7" />
            <path d="M0 0 L150 120 L300 0" fill="none" stroke="#cdb894" strokeWidth=".7" />
            <path d="M14 0 L150 108 L286 0" fill="none" stroke="#c8a96a" strokeWidth=".5" strokeOpacity=".6" />
          </svg>
        </motion.div>

        {/* wax seal */}
        <motion.button
          type="button"
          onClick={open}
          aria-label="Touch the seal to open the invitation"
          className="absolute left-1/2 top-[60%] z-40 h-24 w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-28 sm:w-28"
          whileHover={opened ? {} : { scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          animate={opened ? { scale: [1, 1.18, 0.2], rotate: 35, opacity: [1, 1, 0] } : { scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: opened ? 0.7 : 0.4, ease }}
        >
          {!opened && (
            <>
              <motion.span
                className="absolute inset-0 rounded-full border border-clay/40"
                animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.span
                className="absolute inset-0 rounded-full border border-gold/40"
                animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 1.1 }}
              />
            </>
          )}
          <WaxSeal letters={monogram} className="relative h-full w-full" />
        </motion.button>
      </motion.div>

      <motion.p
        className="relative z-10 mt-14 font-serif text-lg italic text-umber sm:mt-16 sm:text-xl"
        initial={{ opacity: 0 }}
        animate={opened ? { opacity: 0 } : { opacity: [0.45, 1, 0.45] }}
        transition={opened ? { duration: 0.4 } : { duration: 3, repeat: Infinity, delay: 1.2 }}
      >
        Touch the seal to begin
      </motion.p>
    </motion.div>
  );
}
