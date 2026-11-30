import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { scrollToId, useActiveSection, useLockBodyScroll, useScrolled } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Crest, Mandala } from './Ornaments.jsx';
import { ease } from './ui.jsx';

const links = [
  { id: 'families', label: 'Families' },
  { id: 'journey', label: 'Journey' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Events' },
  { id: 'venue', label: 'Venue' },
];

export default function Nav({ visible }) {
  const scrolled = useScrolled(120);
  const active = useActiveSection(links.map((l) => l.id));
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id, 72), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, ease, delay: 2.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled || open ? 'bg-wine-950/85 shadow-[0_10px_40px_-20px_rgba(0,0,0,.8)] backdrop-blur-md' : ''
        }`}
      >
        <nav className="mx-auto grid h-[72px] max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 sm:px-8">
          <ul className="hidden items-center gap-8 lg:flex">
            {links.slice(0, 3).map((l) => (
              <NavLink key={l.id} l={l} active={active} go={go} />
            ))}
          </ul>
          <button onClick={() => go('top')} className="col-start-1 justify-self-start text-gold lg:col-start-2 lg:justify-self-center" aria-label="Back to top">
            <Crest letters={wedding.monogram} className="h-11 w-11" />
          </button>
          <ul className="hidden items-center justify-end gap-8 lg:flex">
            {links.slice(3).map((l) => (
              <NavLink key={l.id} l={l} active={active} go={go} />
            ))}
          </ul>
          <button
            className="col-start-3 grid h-11 w-11 place-items-center justify-self-end text-gold lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X strokeWidth={1.2} /> : <Menu strokeWidth={1.2} />}
          </button>
        </nav>
        <div className={`royal-border opacity-0 transition-opacity duration-700 ${scrolled ? 'opacity-60' : ''}`} style={{ height: 10 }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="velvet fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Mandala className="pointer-events-none absolute h-[130vw] w-[130vw] animate-[spin_90s_linear_infinite] text-gold/10" />
            <ul className="relative space-y-7 text-center">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease }}>
                  <button onClick={() => go(l.id)} className="font-display text-3xl tracking-[0.12em] text-ivory">
                    {l.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <p className="relative mt-12 px-6 text-center font-script text-2xl text-gold sm:text-3xl">{wedding.hashtag}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ l, active, go }) {
  return (
    <li>
      <button onClick={() => go(l.id)} className="group relative py-2 font-display text-[11px] uppercase tracking-[0.3em] text-cream/90 transition hover:text-gold-light">
        {l.label}
        <span className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-500 ${active === l.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
      </button>
    </li>
  );
}
