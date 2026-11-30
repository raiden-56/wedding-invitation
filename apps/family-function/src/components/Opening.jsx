import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, Envelope, Floaters, GiftBox, burst } from '@wedding/shared';
import { Decor } from './Decor.jsx';

/**
 * Interactive cover. The opening animation follows the theme:
 * 'envelope' (wedding, engagement, baby shower), 'gift' (birthday), 'doors' (housewarming, naming).
 */
export default function Opening({ ev, theme, onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const colors = theme.colors;
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => burst([colors.primary, colors.accent, colors.soft, '#ffffff']), 900);
    setTimeout(onOpen, 2500);
  };

  const title = (
    <motion.div animate={open ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
      <p className="eyebrow text-primary">{ev.eventName}</p>
      <h1 className="mt-3 font-display text-4xl text-text sm:text-6xl">{ev.title}</h1>
      <p className="mt-2 font-script text-3xl text-primary sm:text-4xl">{ev.hosts}</p>
    </motion.div>
  );

  const button = (
    <motion.button
      onClick={go}
      animate={open ? { opacity: 0 } : { opacity: 1 }}
      whileHover={{ scale: 1.04 }}
      className="mt-10 rounded-full bg-primary px-8 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-surface shadow-lg"
    >
      Open Invitation
    </motion.button>
  );

  return (
    <motion.div className="wash fixed inset-0 z-[80] overflow-hidden bg-bg" style={{ perspective: 2000 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: EASE }}>
      <Floaters kind={theme.floaters.kind} count={14} colors={theme.floaters.colors} size={[10, 22]} />
      {theme.opening === 'doors' && (
        <>
          {['left', 'right'].map((side) => (
            <motion.div
              key={side}
              className={`absolute inset-y-0 w-1/2 bg-soft ${side === 'left' ? 'left-0 origin-left border-r' : 'right-0 origin-right border-l'} border-primary/30`}
              animate={open ? { rotateY: side === 'left' ? -105 : 105 } : { rotateY: 0 }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
            >
              <div className={`absolute inset-6 rounded-t-full border-2 border-primary/25 ${side === 'left' ? 'right-3' : 'left-3'}`} />
            </motion.div>
          ))}
          <Decor kind="toran" className="absolute inset-x-0 top-0 h-16 w-full" />
        </>
      )}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        {title}
        <div className="mt-8">
          {theme.opening === 'envelope' && (
            <Envelope
              open={open}
              onSeal={go}
              className="w-[min(84vw,420px)]"
              colors={{ back: colors.soft, left: colors.surface, right: colors.bg, bottom: colors.soft, flap: colors.surface, line: colors.accent }}
              seal={<span className="grid h-full w-full place-items-center rounded-full bg-primary font-script text-3xl text-surface shadow-lg">{ev.hosts[0]}</span>}
              card={
                <div className="grid h-full place-items-center bg-soft">
                  <Decor kind={theme.decor} className="h-16" />
                </div>
              }
            />
          )}
          {theme.opening === 'gift' && (
            <button onClick={go} aria-label="Open the invitation" className="block h-56 w-56">
              <GiftBox open={open} theme={{ box: colors.primary, boxShade: colors.text, lid: colors.accent, ribbon: colors.surface, glow: colors.soft }} className="h-full w-full" />
            </button>
          )}
          {theme.opening === 'doors' && (
            <motion.button onClick={go} aria-label="Open the invitation" animate={open ? { opacity: 0, scale: 1.2 } : { opacity: 1 }} className="grid h-40 w-40 place-items-center rounded-full bg-surface shadow-xl">
              <Decor kind={theme.decor === 'toran' ? 'floral' : theme.decor} className="h-24 w-32" />
            </motion.button>
          )}
        </div>
        {button}
      </div>
    </motion.div>
  );
}
