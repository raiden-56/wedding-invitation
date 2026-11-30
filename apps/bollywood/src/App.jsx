import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SiteNav, initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import { wedding } from './data/wedding.js';
import Intro from './components/Intro.jsx';
import { Cast, Hero, Plot, Stills } from './components/Sections.jsx';
import { Countdown, Finale, Rsvp, Showtimes, Venue } from './components/Details.jsx';

const links = [
  { id: 'cast', label: 'Starring' },
  { id: 'plot', label: 'The Plot' },
  { id: 'stills', label: 'Stills' },
  { id: 'showtimes', label: 'Showtimes' },
  { id: 'venue', label: 'Venue' },
  { id: 'rsvp', label: 'Book Seats' },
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
      <AnimatePresence>{!opened && <Intro key="intro" onOpen={() => setOpened(true)} />}</AnimatePresence>
      <SiteNav
        visible={opened}
        links={links}
        brand={
          <span className="font-display text-2xl text-mustard">
            {wedding.initials[0]}
            <span className="text-pink">❤</span>
            {wedding.initials[1]}
          </span>
        }
        theme={{
          scrolled: 'bg-ink/95 shadow-lg',
          link: 'font-condensed text-lg tracking-[0.2em] text-paper hover:text-mustard',
          active: '!text-mustard',
          button: 'text-paper',
          overlay: 'bg-ink',
          overlayLink: 'font-display text-4xl text-paper',
        }}
        overlayDecor={<div className="sprockets absolute inset-x-0 top-0" />}
      />
      <main>
        <Hero ready={opened} />
        <Cast />
        <Plot />
        <Stills />
        <Showtimes />
        <Countdown />
        <Venue />
        <Rsvp />
        <Finale />
      </main>
    </>
  );
}
