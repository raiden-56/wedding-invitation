import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import { SvgDefs } from './components/Ornaments.jsx';
import Intro from './components/Intro.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Families from './components/Families.jsx';
import Journey from './components/Journey.jsx';
import Gallery from './components/Gallery.jsx';
import Events from './components/Events.jsx';
import Countdown from './components/Countdown.jsx';
import Venue from './components/Venue.jsx';
import Finale from './components/Finale.jsx';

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
      <SvgDefs />
      <AnimatePresence>{!opened && <Intro key="intro" onOpen={() => setOpened(true)} />}</AnimatePresence>
      <Nav visible={opened} />
      <main>
        <Hero ready={opened} />
        <Families />
        <Journey />
        <Gallery />
        <Events />
        <Countdown />
        <Venue />
        <Finale />
      </main>
    </>
  );
}
