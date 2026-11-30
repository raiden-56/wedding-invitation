import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { dotDate } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Line, easeEditorial } from './ui.jsx';

/** Minimal cover page. Opening slides the whole page up like turning to the first spread. */
export default function Welcome({ onOpen }) {
  const { bride, groom, ceremony, timeZone, issue, location } = wedding;

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex flex-col bg-paper px-5 py-5 text-ink sm:px-10 sm:py-8"
      exit={{ y: '-100%' }}
      transition={{ duration: 1.3, ease: easeEditorial }}
    >
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="flex items-center justify-between border-b border-ink/15 pb-4"
      >
        <span className="kicker text-smoke">{issue}</span>
        <span className="kicker hidden text-smoke sm:inline">{location}</span>
      </motion.header>

      <div className="flex flex-1 flex-col justify-center">
        <h1 className="display mx-auto w-full max-w-6xl text-[24vw] leading-[0.82] sm:text-[17vw] lg:text-[13.5rem]">
          <Line inView={false} animate delay={0.3}>
            {bride.first}
          </Line>
          <Line inView={false} animate delay={0.45} className="flex items-baseline justify-end gap-[0.15em]">
            <span className="text-[0.4em] italic text-smoke">&amp;</span>
            <span>{groom.first}</span>
          </Line>
        </h1>
        <motion.div
          className="mx-auto mt-8 flex w-full max-w-6xl items-center gap-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
        >
          <span className="h-px flex-1 bg-ink/15" />
          <span className="display text-lg italic tracking-[0.1em] sm:text-2xl">{dotDate(ceremony.start, timeZone, '.')}</span>
          <span className="h-px flex-1 bg-ink/15" />
        </motion.div>
      </div>

      <div className="flex items-end justify-between">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="kicker hidden text-smoke sm:block">
          Please turn the page
        </motion.span>

        <motion.button
          onClick={onOpen}
          aria-label="Open the invitation"
          className="group relative mx-auto grid h-28 w-28 place-items-center rounded-full sm:mx-0 sm:h-32 sm:w-32"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="absolute inset-0 rounded-full border border-ink/20 transition-all duration-700 group-hover:inset-2 group-hover:bg-ink" />
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]" aria-hidden="true">
            <defs>
              <path id="ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
            </defs>
            <text className="fill-ink text-[6.6px] uppercase tracking-[0.22em] transition-colors duration-500 group-hover:fill-ivory" style={{ fontFamily: 'Inter Tight' }}>
              <textPath href="#ring">Open the invitation · Open the invitation ·</textPath>
            </text>
          </svg>
          <ArrowDown size={18} strokeWidth={1.2} className="relative transition-all duration-500 group-hover:translate-y-1 group-hover:text-ivory" />
        </motion.button>

        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="kicker hidden text-smoke sm:block">
          {location}
        </motion.span>
      </div>
    </motion.div>
  );
}
