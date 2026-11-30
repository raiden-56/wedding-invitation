import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { isHosted, sites, siteUrl, PORTS } from '@wedding/shared';
import SiteCard from './components/SiteCard.jsx';

const ease = [0.22, 1, 0.36, 1];

export default function App() {
  const [leaving, setLeaving] = useState(null);

  // Coming back with the browser's Back button restores the page from cache: lift the curtain.
  useEffect(() => {
    const reset = (e) => e.persisted && setLeaving(null);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const open = (site) => {
    setLeaving(site);
    // Let the curtain play, then redirect to the invitation's own port.
    setTimeout(() => {
      window.location.href = siteUrl(site);
    }, 850);
  };

  return (
    <div className="grain relative min-h-svh overflow-x-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[-20vh] h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-champagne/10 blur-[120px]" />

      <header className="relative mx-auto max-w-7xl px-6 pt-14 text-center sm:pt-20 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="text-[11px] uppercase tracking-[0.45em] text-champagne"
        >
          Collection MMXXVII
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease, delay: 0.1 }}
          className="mt-5 font-serif text-5xl font-light leading-[0.95] sm:text-7xl lg:text-8xl"
        >
          The Invitation <em className="gold-text font-normal">Atelier</em>
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.4 }}
          className="mx-auto mt-8 flex max-w-xs items-center gap-3"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-champagne/60" />
          <span className="h-1.5 w-1.5 rotate-45 border border-champagne" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-champagne/60" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mx-auto mt-7 max-w-xl font-serif text-lg italic leading-relaxed text-parchment/70 sm:text-xl"
        >
          Three bespoke digital wedding invitations, each with its own story, palette and opening ritual.
          Choose a card to step inside.
        </motion.p>
      </header>

      <main className="relative mx-auto mt-14 grid max-w-7xl gap-6 px-5 pb-10 sm:mt-20 md:grid-cols-3 lg:gap-8 lg:px-10">
        {sites.map((site, i) => (
          <SiteCard key={site.id} site={site} index={i} onOpen={() => open(site)} />
        ))}
      </main>

      <footer className="relative mx-auto max-w-7xl px-6 pb-14 pt-8 lg:px-10">
        {isHosted ? (
          <p className="border-t border-champagne/15 pt-8 text-center font-serif text-lg italic text-mute">
            Each invitation is a complete, personalisable website.
          </p>
        ) : (
        <div className="flex flex-col items-center justify-between gap-6 border-t border-champagne/15 pt-8 text-sm text-mute md:flex-row">
          <div className="flex items-center gap-3">
            <Terminal size={16} strokeWidth={1.5} className="text-champagne" />
            <span>
              Run everything with <code className="whitespace-nowrap rounded bg-cocoa px-2 py-1 text-champagne-light">npm run dev</code>
            </span>
          </div>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em]">
            <li>Atelier :{PORTS.dashboard}</li>
            {sites.map((s) => (
              <li key={s.id}>
                {s.name} :{s.port}
              </li>
            ))}
          </ul>
        </div>
        )}
      </footer>

      {/* exit curtain */}
      <AnimatePresence>
        {leaving && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center"
            style={{ background: leaving.palette[0] }}
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="font-serif text-3xl italic sm:text-5xl"
              style={{ color: leaving.palette[3] }}
            >
              {leaving.couple}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
