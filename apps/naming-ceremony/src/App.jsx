import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MusicControl, SiteNav, initSmoothScroll, useBackgroundMusic, useLockBodyScroll } from '@wedding/shared';
import { event } from './data/event.js';
import Intro from './components/Intro.jsx';
import { Blessings, Ceremony, Countdown, Final, Gallery, Hero, Invitation, LittleOne, NameReveal } from './components/Sections.jsx';

const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'little-one', label: 'Little One' },
  ...(event.nameReveal.enabled ? [{ id: 'name', label: 'Name Reveal' }] : []),
  { id: 'gallery', label: 'Gallery' },
  { id: 'ceremony', label: 'Ceremony' },
  { id: 'blessings', label: 'Blessings' },
];

export default function App() {
  const [opened, setOpened] = useState(false);
  const music = useBackgroundMusic({ src: event.music, melody: 'lullaby' });
  useLockBodyScroll(!opened);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (opened) initSmoothScroll();
  }, [opened]);

  return (
    <>
      <AnimatePresence>{!opened && <Intro key="intro" onStart={music.start} onOpen={() => setOpened(true)} />}</AnimatePresence>
      <SiteNav
        visible={opened}
        links={links}
        brand={<span className="font-script text-3xl text-gold">Little Star</span>}
        theme={{
          scrolled: 'bg-ivory/90 backdrop-blur-md shadow-sm',
          link: 'text-xs font-semibold uppercase tracking-[0.18em] text-bark hover:text-gold',
          active: '!text-gold',
          button: 'text-bark',
          overlay: 'sunrise bg-ivory',
          overlayLink: 'font-serif text-4xl text-bark',
        }}
      />
      {opened && <MusicControl music={music} buttonClass="bg-white/90 text-bark shadow-md hover:bg-butter" className="text-gold" />}
      <main>
        <Hero ready={opened} />
        <Invitation />
        <LittleOne />
        <NameReveal />
        <Gallery />
        <Ceremony />
        <Countdown />
        <Blessings />
        <Final />
      </main>
    </>
  );
}
