import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SiteNav, initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import { wedding } from './data/wedding.js';
import Intro from './components/Intro.jsx';
import { Moon, Starfield } from './components/Sky.jsx';
import { Constellation, Gallery, Hero, Invitation } from './components/Sections.jsx';
import { Countdown, Events, Finale, Venue } from './components/Details.jsx';

const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Celebrations' },
  { id: 'venue', label: 'Venue' },
];

export default function App() {
  const [opened, setOpened] = useState(false);
  useLockBodyScroll(!opened);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (opened) initSmoothScroll();
  }, [opened]);

  return (
    <>
      {/* fixed sky behind every section */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,#1c2550,#0b1026_65%)]">
        <Starfield className="absolute inset-0" />
      </div>
      <AnimatePresence>{!opened && <Intro key="intro" onOpen={() => setOpened(true)} />}</AnimatePresence>
      <SiteNav
        visible={opened}
        links={links}
        brand={
          <span className="flex items-center gap-2 font-thin text-2xl tracking-[0.15em] text-ivory">
            <Moon phase="crescent" className="h-7 w-7" />
            {wedding.initials.join(' · ')}
          </span>
        }
        theme={{
          scrolled: 'bg-night/80 backdrop-blur-md border-b border-silver/10',
          link: 'text-[11px] uppercase tracking-[0.3em] text-silver/80 hover:text-gold',
          active: '!text-gold',
          button: 'text-silver',
          overlay: 'bg-night/95 backdrop-blur',
          overlayLink: 'font-thin text-4xl tracking-[0.1em] text-ivory',
        }}
      />
      <main>
        <Hero ready={opened} />
        <Invitation />
        <Constellation />
        <Gallery />
        <Events />
        <Countdown />
        <Venue />
        <Finale />
      </main>
    </>
  );
}
