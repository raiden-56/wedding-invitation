import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import Intro from './components/Intro.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Invitation from './components/Invitation.jsx';
import LoveStory from './components/LoveStory.jsx';
import Gallery from './components/Gallery.jsx';
import Ceremony from './components/Ceremony.jsx';
import Reception from './components/Reception.jsx';
import Finale from './components/Finale.jsx';

export default function App() {
  const [opened, setOpened] = useState(false);
  useLockBodyScroll(!opened);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Smooth scrolling starts only once the invitation is opened, so the cover stays still.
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
        <LoveStory />
        <Gallery />
        <Ceremony />
        <Reception />
        <Finale />
      </main>
    </>
  );
}
