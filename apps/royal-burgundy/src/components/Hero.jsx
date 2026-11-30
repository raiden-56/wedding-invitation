import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Img, longDate, scrollToId } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { GoldDivider } from './Ornaments.jsx';
import { Letters, ease } from './ui.jsx';

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const { bride, groom, timeZone, tagline, hero, city } = wedding;

  const fadeIn = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.4, ease, delay },
  });

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-wine-950">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.3, filter: 'brightness(.4)' }}
          animate={ready ? { scale: 1.05, filter: 'brightness(1)' } : {}}
          transition={{ duration: 4, ease }}
        >
          <Img src={hero.photo} alt={hero.alt} priority className="h-full w-full object-cover object-[50%_40%]" />
        </motion.div>
      </motion.div>

      {/* grade + vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-wine-950/70 via-wine-900/25 to-wine-950/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(34,5,12,.75))]" />
      <div className="absolute inset-0 mix-blend-soft-light bg-[#7a1f2b]/40" />

      {/* letterbox bars */}
      <motion.div className="absolute inset-x-0 top-0 z-10 bg-black" initial={{ height: '50%' }} animate={ready ? { height: '0%' } : {}} transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }} />
      <motion.div className="absolute inset-x-0 bottom-0 z-10 bg-black" initial={{ height: '50%' }} animate={ready ? { height: '0%' } : {}} transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }} />

      {/* gold frame */}
      <motion.div
        className="pointer-events-none absolute inset-4 border border-gold/35 sm:inset-7"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.6, ease, delay: 1.6 }}
      />

      <motion.div style={{ y: textY, opacity: fade }} className="relative flex h-full flex-col items-center justify-end px-6 pb-24 text-center sm:pb-28">
        <motion.p {...fadeIn(1.4)} className="label text-gold-light">
          {tagline}
        </motion.p>

        <h1 className="mt-6 flex flex-col items-center font-display leading-[0.95] text-ivory">
          <Letters text={bride.first.toUpperCase()} animate={ready} delay={1.6} className="text-[13vw] tracking-[0.06em] sm:text-7xl xl:text-8xl" />
          <motion.span
            className="block font-script text-5xl leading-[0.8] text-gold sm:text-6xl"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease, delay: 2.1 }}
          >
            &amp;
          </motion.span>
          <Letters text={groom.first.toUpperCase()} animate={ready} delay={2.2} className="text-[13vw] tracking-[0.06em] sm:text-7xl xl:text-8xl" />
        </h1>

        <motion.div {...fadeIn(2.8)}>
          <GoldDivider className="mx-auto mt-6 text-gold" width={240} />
          <p className="mt-4 font-serif text-xl italic text-cream sm:text-2xl">{longDate(mainEvent.start, timeZone)}</p>
          <p className="label mt-2 text-gold/90">{city}</p>
        </motion.div>
      </motion.div>

      <motion.button
        {...fadeIn(3.2)}
        onClick={() => scrollToId('families', 72)}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 sm:bottom-10"
        aria-label="Scroll down"
      >
        <span className="block h-12 w-px overflow-hidden bg-gold/25">
          <motion.span className="block h-1/2 w-full bg-gold" animate={{ y: ['-100%', '200%'] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
        </span>
      </motion.button>
    </section>
  );
}
