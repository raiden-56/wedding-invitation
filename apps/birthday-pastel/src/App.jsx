import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MusicControl, SiteNav, initSmoothScroll, useBackgroundMusic, useLockBodyScroll } from '@wedding/shared';
import { birthday } from './data/birthday.js';
import Intro from './components/Intro.jsx';
import { CakeWish, Celebration, Finale, Hero, Letter, Memories, Surprise } from './components/Sections.jsx';

const links = [
  { id: 'celebrate', label: 'Countdown' },
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Message' },
  { id: 'wish', label: 'Make a Wish' },
  { id: 'surprise', label: 'Surprise' },
];

export default function App() {
  const [opened, setOpened] = useState(false);
  const music = useBackgroundMusic({ src: birthday.music, melody: 'birthday' });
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
        brand={<span className="font-script text-3xl text-rose">{birthday.name}</span>}
        theme={{
          scrolled: 'bg-cream/85 backdrop-blur-md shadow-sm',
          link: 'text-xs font-semibold uppercase tracking-[0.2em] text-plum hover:text-rose',
          active: '!text-rose',
          button: 'text-plum',
          overlay: 'dreamy bg-cream',
          overlayLink: 'font-serif text-4xl italic text-plum',
        }}
      />
      {opened && <MusicControl music={music} buttonClass="bg-white/80 text-plum shadow-md hover:bg-blush" className="text-rose" />}
      <main>
        <Hero ready={opened} />
        <Celebration />
        <Memories />
        <Letter />
        <CakeWish />
        <Surprise />
        <Finale />
      </main>
    </>
  );
}
