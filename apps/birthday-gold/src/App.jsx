import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MusicControl, SiteNav, initSmoothScroll, useBackgroundMusic, useLockBodyScroll } from '@wedding/shared';
import { birthday } from './data/birthday.js';
import Intro from './components/Intro.jsx';
import { CakeSection, Finale, Hero, Message, Moments, Story, Surprise } from './components/Sections.jsx';

const links = [
  { id: 'moments', label: 'Moments' },
  { id: 'story', label: 'Story' },
  { id: 'message', label: 'Message' },
  { id: 'cake', label: 'Cake' },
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
        brand={<span className="gold-foil font-display text-2xl tracking-[0.2em]">{birthday.name.toUpperCase()}</span>}
        theme={{
          scrolled: 'bg-onyx/90 backdrop-blur-md border-b border-gold/15',
          link: 'text-[11px] uppercase tracking-[0.3em] text-pearl/80 hover:text-gold',
          active: '!text-gold',
          button: 'text-gold',
          overlay: 'bg-onyx',
          overlayLink: 'font-display text-3xl tracking-[0.15em] text-pearl',
        }}
      />
      {opened && <MusicControl music={music} buttonClass="border border-gold/50 bg-onyx/70 text-gold hover:bg-gold hover:text-onyx" className="text-gold" />}
      <main>
        <Hero ready={opened} />
        <Moments />
        <Story />
        <Message />
        <CakeSection />
        <Surprise />
        <Finale />
      </main>
    </>
  );
}
