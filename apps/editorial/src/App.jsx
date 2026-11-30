import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import Welcome from './components/Welcome.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Invitation from './components/Invitation.jsx';
import Story from './components/Story.jsx';
import Moments from './components/Moments.jsx';
import WeddingDay from './components/WeddingDay.jsx';
import Reception from './components/Reception.jsx';
import Closing from './components/Closing.jsx';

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
      <AnimatePresence>{!opened && <Welcome key="welcome" onOpen={() => setOpened(true)} />}</AnimatePresence>
      <Nav visible={opened} />
      <main>
        <Hero ready={opened} />
        <Invitation />
        <Story />
        <Moments />
        <WeddingDay />
        <Reception />
        <Closing />
      </main>
    </>
  );
}
