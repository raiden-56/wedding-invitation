import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useActiveSection, useLockBodyScroll, useScrolled } from '../hooks/index.js';
import { scrollToId } from '../utils/scroll.js';

/**
 * Themeable fixed navigation with a full-screen mobile menu.
 * links: [{ id, label }]   brand: ReactNode   extra: ReactNode (e.g. a music button)
 * theme: class names { bar, scrolled, link, active, overlay, overlayLink, button }
 */
export function SiteNav({ links, brand, extra, visible = true, delay = 0.6, theme = {}, overlayDecor }) {
  const scrolled = useScrolled(60);
  const active = useActiveSection(links.map((l) => l.id));
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id, 64), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: visible ? delay : 0 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${theme.bar || ''} ${scrolled || open ? theme.scrolled || '' : ''}`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <button onClick={() => go('top')} aria-label="Back to top" className="shrink-0">
            {brand}
          </button>
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className={`relative py-1 transition ${theme.link || ''} ${active === l.id ? theme.active || '' : ''}`}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            {extra}
            <button
              className={`grid h-11 w-11 place-items-center lg:hidden ${theme.button || ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X strokeWidth={1.4} /> : <Menu strokeWidth={1.4} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className={`fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden lg:hidden ${theme.overlay || ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {overlayDecor}
            <ul className="relative space-y-5 text-center">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}>
                  <button onClick={() => go(l.id)} className={theme.overlayLink || 'text-3xl'}>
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
