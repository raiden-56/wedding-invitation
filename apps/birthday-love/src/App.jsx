import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MusicControl, SiteNav, initSmoothScroll, useBackgroundMusic, useLockBodyScroll } from '@wedding/shared';
import { birthday } from './data/birthday.js';
import Intro from './components/Intro.jsx';
import { Finale, Hero, Letter, Memories, Reasons, Surprise, Wish } from './components/Sections.jsx';

const links = [
  { id: 'memories', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'reasons', label: 'Why You' },
  { id: 'wish', label: 'Wish' },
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
        brand={<span className="font-script text-3xl text-rosewood">{birthday.name} ❤</span>}
        theme={{
          scrolled: 'bg-ivory/90 backdrop-blur-md shadow-sm',
          link: 'text-xs uppercase tracking-[0.2em] text-wine hover:text-rosewood',
          active: '!text-rosewood',
          button: 'text-wine',
          overlay: 'blush-wash bg-ivory',
          overlayLink: 'font-script text-5xl text-rosewood',
        }}
      />
      {opened && <MusicControl music={music} buttonClass="bg-white/85 text-rosewood shadow-md hover:bg-blush" className="text-rosewood" />}
      <main>
        <Hero ready={opened} />
        <Memories />
        <Letter />
        <Reasons />
        <Wish />
        <Surprise />
        <Finale />
      </main>
    </>
  );
}
