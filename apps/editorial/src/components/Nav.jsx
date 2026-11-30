import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { longDate, scrollToId, useLockBodyScroll } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { easeEditorial } from './ui.jsx';

const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'story', label: 'Our Story' },
  { id: 'moments', label: 'Moments' },
  { id: 'wedding-day', label: 'The Wedding Day' },
  { id: 'reception', label: 'Reception' },
];

export default function Nav({ visible }) {
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);
  const { initials, ceremony, timeZone, hashtag } = wedding;

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id, 0), open ? 600 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.4 }}
        className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
      >
        <nav className="flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
          <button onClick={() => go('top')} className="display text-2xl italic" aria-label="Back to top">
            {initials[0]}&amp;{initials[1]}
          </button>
          <button onClick={() => setOpen(true)} className="group flex items-center gap-3" aria-label="Open menu" aria-expanded={open}>
            <span className="kicker">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-7 bg-current transition-all duration-500 group-hover:w-5" />
              <span className="block h-px w-5 bg-current transition-all duration-500 group-hover:w-7" />
            </span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink px-5 py-5 text-ivory sm:px-10 sm:py-7"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.9, ease: easeEditorial }}
          >
            <div className="flex items-center justify-between">
              <span className="display text-2xl italic">
                {initials[0]}&amp;{initials[1]}
              </span>
              <button onClick={() => setOpen(false)} className="kicker flex items-center gap-3" aria-label="Close menu">
                Close <span className="relative block h-5 w-5"><span className="absolute top-1/2 block h-px w-5 rotate-45 bg-current" /><span className="absolute top-1/2 block h-px w-5 -rotate-45 bg-current" /></span>
              </button>
            </div>

            <div className="grid flex-1 items-center gap-10 md:grid-cols-[2fr_1fr]">
              <ul className="space-y-1 sm:space-y-2">
                {links.map((l, i) => (
                  <li key={l.id} className="overflow-hidden">
                    <motion.button
                      onClick={() => go(l.id)}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.9, ease: easeEditorial, delay: 0.3 + i * 0.06 }}
                      className="group flex items-baseline gap-4 text-left"
                    >
                      <span className="kicker w-8 text-stone">0{i + 1}</span>
                      <span className="display text-5xl leading-[1.05] transition-all duration-500 group-hover:italic group-hover:text-stone sm:text-7xl">
                        {l.label}
                      </span>
                    </motion.button>
                  </li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="hidden space-y-6 border-l border-ivory/15 pl-8 md:block"
              >
                <div>
                  <p className="kicker text-stone">Date</p>
                  <p className="display mt-2 text-2xl">{longDate(ceremony.start, timeZone)}</p>
                </div>
                <div>
                  <p className="kicker text-stone">Venue</p>
                  <p className="display mt-2 text-2xl">{ceremony.venue.name}</p>
                  <p className="mt-1 text-sm text-ivory/60">{ceremony.venue.address}</p>
                </div>
                <p className="kicker text-stone">{hashtag}</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
