import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, dotDate } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Bell, Nilavilakku } from './Kerala.jsx';

/** Cream cover framed in kasavu; lighting the nilavilakku opens the invitation. */
export default function Intro({ onOpen }) {
  const [lit, setLit] = useState(false);
  const { bride, groom, timeZone, malayalamTitle } = wedding;

  const light = () => {
    if (lit) return;
    setLit(true);
    setTimeout(onOpen, 2600);
  };

  return (
    <motion.div className="fixed inset-0 z-[80] overflow-hidden bg-kasavu" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 1, ease: EASE }}>
      <div className="kasavu-band absolute inset-x-0 top-3" />
      <div className="kasavu-band absolute inset-x-0 bottom-3" />
      <div className="kasavu-band-v absolute inset-y-3 left-3 hidden sm:block" />
      <div className="kasavu-band-v absolute inset-y-3 right-3 hidden sm:block" />
      <Bell className="absolute left-[12%] top-0 h-28 animate-[swing_4s_ease-in-out_infinite] [transform-origin:top]" />
      <Bell className="absolute right-[12%] top-0 h-24 animate-[swing_4.6s_ease-in-out_infinite] [transform-origin:top]" />
      <style>{'@keyframes swing{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-4deg)}}'}</style>

      {/* warm glow once lit */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,196,90,.55),transparent_55%)]"
        initial={{ opacity: 0 }}
        animate={lit ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.4, delay: 0.6 }}
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="font-mal text-2xl text-kumkum sm:text-3xl">
          {malayalamTitle}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.2 }} className="mt-3 font-display text-4xl text-teak sm:text-6xl">
          {bride.first} <span className="text-zari">&amp;</span> {groom.first}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-2 tracking-[0.3em] text-teak/70">
          {dotDate(mainEvent.start, timeZone)} · Guruvayur
        </motion.p>

        <motion.button
          onClick={light}
          aria-label="Touch the lamp to light it and open the invitation"
          className="mt-8 h-[38vh] max-h-80 min-h-56 outline-none focus-visible:ring-2 focus-visible:ring-zari"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
        >
          <Nilavilakku lit={lit} className="h-full w-auto drop-shadow-[0_20px_30px_rgba(74,53,32,.25)]" />
        </motion.button>

        <motion.p
          className="mt-6 font-display text-lg text-zari"
          animate={lit ? { opacity: 1 } : { opacity: [0.45, 1, 0.45] }}
          transition={lit ? {} : { duration: 2.6, repeat: Infinity }}
        >
          {lit ? 'May this light bless the new beginning' : 'Touch the lamp to light it'}
        </motion.p>
      </div>
    </motion.div>
  );
}
