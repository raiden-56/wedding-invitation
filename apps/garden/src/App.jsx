import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import Intro from './components/Intro.jsx';
import Nav from './components/Nav.jsx';
import { Gallery, Hero, Invitation, Story } from './components/Sections.jsx';
import { Countdown, Events, Finale, Rsvp, Venue } from './components/Details.jsx';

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
      <Nav visible={opened} />
      <main>
        <Hero ready={opened} />
        <Invitation />
        <Story />
        <Gallery />
        <Events />
        <Countdown />
        <Venue />
        <Rsvp />
        <Finale />
      </main>
    </>
  );
}
