import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Img, dashboardUrl, longDate } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Crest, GoldDivider } from './Ornaments.jsx';
import { Letters, Reveal } from './ui.jsx';

export default function Finale() {
  const { finale, bride, groom, timeZone, hashtag, monogram } = wedding;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '10%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1.05]);

  return (
    <>
      <section ref={ref} className="relative h-[110svh] min-h-[680px] overflow-hidden bg-wine-950">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <Img src={finale.photo} alt={`${bride.first} and ${groom.first}`} className="h-full w-full object-cover object-[50%_25%]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-wine-950/60 via-wine-950/30 to-wine-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(34,5,12,.8))]" />

        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-24 text-center">
          <Reveal>
            <p className="font-serif text-3xl font-light italic leading-snug text-ivory sm:text-5xl">“{finale.quote}”</p>
            <p className="label mt-5 text-gold">{finale.translation}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <GoldDivider className="mx-auto mt-10 text-gold" width={240} />
          </Reveal>
          <h2 className="mt-8 font-script text-7xl text-gold-light sm:text-9xl">
            <Letters text={`${bride.first} & ${groom.first}`} inView stagger={0.05} />
          </h2>
          <Reveal delay={0.4}>
            <p className="mt-4 font-display tracking-[0.3em] text-cream">{longDate(mainEvent.start, timeZone).toUpperCase()}</p>
          </Reveal>
        </div>
      </section>

      <footer className="velvet px-6 pb-12 pt-16 text-center">
        <Crest letters={monogram} className="mx-auto h-20 w-20 text-gold" />
        <p className="mt-6 break-words font-script text-[2rem] leading-tight text-gold-light sm:text-4xl">{hashtag}</p>
        <p className="label mt-3 text-cream/60">With the blessings of the Rathore &amp; Shekhawat families</p>
        <div className="royal-border mx-auto mt-10 max-w-md opacity-60" />
        <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 text-[10px] uppercase tracking-[0.25em] text-cream/50 sm:flex-row">
          <a href={dashboardUrl()} className="flex items-center gap-2 transition hover:text-gold">
            <ArrowLeft size={13} strokeWidth={1.4} /> The Invitation Atelier
          </a>
          <span>Placeholder photographs via Unsplash</span>
        </div>
      </footer>
    </>
  );
}
