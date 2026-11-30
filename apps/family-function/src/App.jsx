import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MusicControl, SiteNav, initSmoothScroll, useBackgroundMusic, useLockBodyScroll } from '@wedding/shared';
import { config } from './config/event.js';
import { applyTheme, themes } from './config/themes.js';
import Opening from './components/Opening.jsx';
import { Blessings, Countdown, Details, Final, Gallery, Hero, Invitation, Story, ThemeSwitcher } from './components/Sections.jsx';

const initialOccasion = () => {
  const q = new URLSearchParams(window.location.search).get('occasion');
  return config.showThemeSwitcher && q && config.events[q] ? q : config.active;
};

export default function App() {
  const [occasion, setOccasion] = useState(initialOccasion);
  const [opened, setOpened] = useState(false);
  const ev = config.events[occasion];
  const theme = useMemo(() => ({ ...themes[occasion], colors: { ...themes[occasion].colors, ...config.colors } }), [occasion]);
  const music = useBackgroundMusic({ src: config.music, melody: theme.melody });
  const on = config.sections;

  useLockBodyScroll(!opened);
  useEffect(() => {
    applyTheme(theme);
    document.title = `${ev.title} — ${ev.hosts}`;
  }, [theme, ev]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (opened) initSmoothScroll();
  }, [opened]);

  const switchOccasion = (id) => {
    const url = new URL(window.location.href);
    url.searchParams.set('occasion', id);
    window.history.replaceState(null, '', url);
    setOccasion(id);
    window.__lenis?.scrollTo(0, { immediate: true });
  };

  const links = [
    on.invitation && { id: 'invitation', label: 'Invitation' },
    on.story && { id: 'story', label: 'Story' },
    on.gallery && { id: 'gallery', label: 'Gallery' },
    on.details && { id: 'details', label: 'Details' },
    on.blessings && { id: 'blessings', label: 'Blessings' },
  ].filter(Boolean);

  const tz = config.timeZone;
  return (
    <>
      <AnimatePresence>{!opened && <Opening key={`open-${occasion}`} ev={ev} theme={theme} onStart={music.start} onOpen={() => setOpened(true)} />}</AnimatePresence>
      <SiteNav
        visible={opened}
        links={links}
        brand={<span className="font-script text-3xl text-primary">{ev.hosts}</span>}
        theme={{
          scrolled: 'bg-bg/90 backdrop-blur-md shadow-sm',
          link: 'text-xs font-medium uppercase tracking-[0.2em] text-text hover:text-primary',
          active: '!text-primary',
          button: 'text-text',
          overlay: 'wash bg-bg',
          overlayLink: 'font-display text-4xl text-text',
        }}
      />
      {opened && <MusicControl music={music} buttonClass="bg-surface/90 text-text shadow-md hover:bg-soft" className="text-primary" />}
      {opened && config.showThemeSwitcher && <ThemeSwitcher active={occasion} onChange={switchOccasion} />}
      <main key={occasion}>
        <Hero ev={ev} theme={theme} tz={tz} ready={opened} />
        {on.invitation && <Invitation ev={ev} theme={theme} tz={tz} />}
        {on.story && <Story ev={ev} theme={theme} />}
        {on.gallery && <Gallery ev={ev} theme={theme} />}
        {on.details && <Details ev={ev} tz={tz} />}
        {on.countdown && <Countdown ev={ev} theme={theme} />}
        {on.blessings && <Blessings ev={ev} theme={theme} />}
        {on.final && <Final ev={ev} tz={tz} />}
      </main>
    </>
  );
}
