import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import { Img, dashboardUrl, longDate } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Divider, Monogram } from './Ornaments.jsx';
import { Reveal } from './ui.jsx';

export default function Finale() {
  const { finale, bride, groom, ceremony, timeZone, hashtag, monogram } = wedding;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <>
      <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Img src={finale.photo} alt={`${bride.first} and ${groom.first}`} className="h-full w-full object-cover object-[50%_35%]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/20" />
        <div className="pointer-events-none absolute inset-4 border border-ivory/20 sm:inset-6" />

        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-ivory sm:pb-28">
          <Reveal>
            <p className="eyebrow text-beige">With love &amp; gratitude</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl font-serif text-2xl font-light italic leading-relaxed sm:text-3xl">“{finale.message}”</p>
          </Reveal>
          <Reveal delay={0.3}>
            <h2 className="mt-10 font-script text-6xl text-champagne sm:text-8xl">
              {bride.first} &amp; {groom.first}
            </h2>
          </Reveal>
          <Reveal delay={0.4}>
            <Divider className="mx-auto mt-6 text-champagne" width={180} />
            <p className="mt-4 font-serif text-lg tracking-[0.2em]">{longDate(ceremony.start, timeZone)}</p>
          </Reveal>
        </div>
      </section>

      <footer className="paper px-6 py-16 text-center">
        <Monogram letters={monogram} className="mx-auto h-20 w-20 text-gold" />
        <p className="mt-6 font-serif text-2xl italic text-umber">{hashtag}</p>
        <p className="mx-auto mt-3 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.3em] text-umber/70">
          Made with <Heart size={12} className="fill-clay text-clay" /> for our families &amp; friends
        </p>
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-4 border-t border-gold/20 pt-6 text-[11px] uppercase tracking-[0.2em] text-umber/60 sm:flex-row">
          <a href={dashboardUrl()} className="flex items-center gap-2 transition hover:text-gold-deep">
            <ArrowLeft size={13} strokeWidth={1.4} /> The Invitation Atelier
          </a>
          <span>Placeholder photographs via Unsplash</span>
        </div>
      </footer>
    </>
  );
}
