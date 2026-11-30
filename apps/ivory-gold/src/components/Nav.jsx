import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToId, useActiveSection, useLockBodyScroll, useScrolled } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ease } from './ui.jsx';
import { FloralCorner } from './Ornaments.jsx';

export const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'ceremony', label: 'Ceremony' },
  { id: 'reception', label: 'Reception' },
];

export default function Nav({ visible }) {
  const scrolled = useScrolled(typeof window !== 'undefined' ? window.innerHeight * 0.8 : 600);
  const active = useActiveSection(links.map((l) => l.id));
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id, 70), open ? 350 : 0);
  };

  const [a, b] = wedding.monogram;
  const solid = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 1, ease, delay: 1.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
          solid ? 'border-b border-gold/15 bg-ivory/85 text-ink backdrop-blur-md' : 'text-ivory'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <button onClick={() => go('top')} className="font-serif text-2xl italic tracking-wide" aria-label="Back to top">
            {a}
            <span className="mx-1 font-script text-xl text-champagne">&amp;</span>
            {b}
          </button>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="group relative py-2 text-[11px] uppercase tracking-[0.28em] opacity-90 transition hover:opacity-100"
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-500 ${
                      active === l.id ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <button
            className="grid h-11 w-11 place-items-center md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X strokeWidth={1.2} /> : <Menu strokeWidth={1.2} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="paper fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.7, ease }}
          >
            <FloralCorner className="absolute bottom-4 left-4 w-32 -scale-y-100 text-gold/60" />
            <FloralCorner className="absolute bottom-4 right-4 w-32 -scale-100 text-gold/60" />
            <ul className="space-y-6 text-center">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease }}
                >
                  <button onClick={() => go(l.id)} className="font-serif text-4xl font-light text-ink">
                    <span className="mr-3 align-middle font-sans text-[10px] tracking-[0.3em] text-gold">0{i + 1}</span>
                    {l.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <p className="mt-12 eyebrow text-umber/70">{wedding.hashtag}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
