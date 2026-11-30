import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Img, dotDate, longDate } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Line, ease } from './ui.jsx';

/** The cover: full-bleed photograph with a magazine masthead of the couple's names. */
export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const mastY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const { bride, groom, ceremony, timeZone, tagline, hero, issue, location } = wedding;

  const fade = (delay) => ({
    initial: { opacity: 0 },
    animate: ready ? { opacity: 1 } : {},
    transition: { duration: 1.2, delay },
  });

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-ivory">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div className="h-full w-full" initial={{ scale: 1.2 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.6, ease }}>
          <Img src={hero.photo} alt={hero.alt} priority className="h-full w-full object-cover object-[50%_35%] saturate-[.8]" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-transparent to-ink/65" />

      {/* masthead */}
      <motion.div style={{ y: mastY }} className="absolute inset-x-0 top-20 px-4 sm:top-24 sm:px-10">
        <h1 className="display text-center text-[15.5vw] leading-[0.85] tracking-[-0.03em] sm:text-[13vw]">
          <Line inView={false} animate={ready} delay={0.5}>
            {bride.first}
            <span className="mx-[0.06em] italic text-ivory/70">&amp;</span>
            {groom.first}
          </Line>
        </h1>
        <motion.div {...fade(1.1)} className="mt-4 flex items-center justify-between border-y border-ivory/30 py-2.5 sm:mt-6">
          <span className="kicker">{issue}</span>
          <span className="kicker hidden sm:inline">{dotDate(ceremony.start, timeZone, '.')}</span>
          <span className="kicker">{location}</span>
        </motion.div>
      </motion.div>

      {/* cover lines */}
      <div className="absolute inset-x-0 bottom-0 grid gap-6 px-5 pb-8 sm:grid-cols-2 sm:items-end sm:px-10 sm:pb-12">
        <div>
          <motion.p {...fade(1.3)} className="kicker text-ivory/80">
            The cover story
          </motion.p>
          <h2 className="display mt-3 text-5xl italic leading-none sm:text-7xl">
            <Line inView={false} animate={ready} delay={1.2}>
              The Wedding
            </Line>
          </h2>
          <motion.p {...fade(1.5)} className="mt-4 text-sm tracking-wide text-ivory/85 sm:text-base">
            {longDate(ceremony.start, timeZone)} — {ceremony.venue.name}, Goa
          </motion.p>
        </div>
        <motion.p {...fade(1.7)} className="display max-w-xs text-xl italic leading-snug text-ivory/90 sm:justify-self-end sm:text-right sm:text-2xl">
          “{tagline}”
        </motion.p>
      </div>
    </section>
  );
}
