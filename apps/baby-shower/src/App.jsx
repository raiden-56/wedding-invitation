import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MusicControl, SiteNav, initSmoothScroll, useBackgroundMusic, useLockBodyScroll } from '@wedding/shared';
import { event } from './data/event.js';
import Intro from './components/Intro.jsx';
import { Blessings, Ceremony, Countdown, Final, Gallery, Hero, Invitation, Story } from './components/Sections.jsx';

const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'story', label: 'Our Story' },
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
        brand={<span className="font-script text-3xl text-rose">{event.parents.mother} &amp; {event.parents.father}</span>}
        theme={{
          scrolled: 'bg-ivory/90 backdrop-blur-md shadow-sm',
          link: 'text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:text-rose',
          active: '!text-rose',
          button: 'text-ink',
          overlay: 'cotton bg-ivory',
          overlayLink: 'font-serif text-4xl text-ink',
        }}
      />
      {opened && <MusicControl music={music} buttonClass="bg-white/90 text-ink shadow-md hover:bg-pink" className="text-rose" />}
      <main>
        <Hero ready={opened} />
        <Invitation />
        <Story />
        <Gallery />
        <Ceremony />
        <Countdown />
        <Blessings />
        <Final />
      </main>
    </>
  );
}
