import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SiteNav, initSmoothScroll, useLockBodyScroll } from '@wedding/shared';
import { wedding } from './data/wedding.js';
import Intro from './components/Intro.jsx';
import { Gallery, Hero, Invitation, Story } from './components/Sections.jsx';
import { Ceremonies, Countdown, Finale, Sadya, Venue } from './components/Details.jsx';

const links = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'story', label: 'Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'ceremonies', label: 'Ceremonies' },
  { id: 'sadya', label: 'Sadya' },
  { id: 'venue', label: 'Venue' },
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
          <span className="font-display text-xl text-teak">
            {wedding.initials[0]} <span className="text-zari">&amp;</span> {wedding.initials[1]}
          </span>
        }
        theme={{
          bar: 'bg-kasavu/0',
          scrolled: '!bg-kasavu/95 shadow-[0_8px_20px_-14px_rgba(74,53,32,.5)] backdrop-blur',
          link: 'text-xs font-medium uppercase tracking-[0.2em] text-teak hover:text-zari',
          active: '!text-kumkum',
          button: 'text-teak',
          overlay: 'bg-kasavu',
          overlayLink: 'font-display text-4xl text-teak',
        }}
        overlayDecor={<div className="kasavu-band absolute inset-x-0 bottom-6" />}
      />
      <main>
        <Hero ready={opened} />
        <Invitation />
        <Story />
        <Gallery />
        <Ceremonies />
        <Sadya />
        <Countdown />
        <Venue />
        <Finale />
      </main>
    </>
  );
}
