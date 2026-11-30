import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EASE, scrollToId, useLockBodyScroll, useScrolled } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Sprig } from './Botanicals.jsx';

export const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'story', label: 'Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Events' },
  { id: 'venue', label: 'Venue' },
  { id: 'rsvp', label: 'RSVP' },
];

export default function Nav({ visible }) {
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);
  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id, 64), open ? 300 : 0);
  };
  const [a, b] = wedding.initials;

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={visible ? { y: 0 } : {}}
        transition={{ duration: 0.9, ease: EASE, delay: 0.6 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-cream/90 shadow-sm backdrop-blur-md' : ''}`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <button onClick={() => go('top')} className="font-display text-xl italic text-sage-deep" aria-label="Back to top">
            {a}
            <span className="font-script text-rose"> &amp; </span>
            {b}
          </button>
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`text-xs font-semibold uppercase tracking-[0.2em] transition hover:text-rose ${
                    l.id === 'rsvp' ? 'rounded-full bg-sage-deep px-4 py-2 text-cream hover:bg-rose hover:text-cream' : 'text-sage-deep'
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <button className="grid h-11 w-11 place-items-center text-sage-deep md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </button>
        </nav>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="wash fixed inset-0 z-40 flex flex-col items-center justify-center bg-cream md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Sprig className="absolute bottom-0 left-2 h-56 text-sage" />
            <Sprig className="absolute right-2 top-16 h-48 -scale-100 text-sage" />
            <ul className="space-y-5 text-center">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                  <button onClick={() => go(l.id)} className="font-display text-4xl text-sage-deep">
                    {l.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
