import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Img, longDate, scrollToId } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Divider } from './Ornaments.jsx';
import { ease } from './ui.jsx';

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const { bride, groom, ceremony, timeZone, tagline, hero } = wedding;
  const show = (delay) => ({
    initial: { opacity: 0, y: 26, filter: 'blur(6px)' },
    animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 1.4, ease, delay },
  });

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.18 }}
          animate={ready ? { scale: 1 } : {}}
          transition={{ duration: 3.2, ease }}
        >
          <Img src={hero.photo} alt={hero.alt} priority className="h-full w-full object-cover object-[50%_30%]" />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/5 via-45% to-ink/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(46,36,28,.55))]" />
      <div className="pointer-events-none absolute inset-4 border border-ivory/20 sm:inset-6" />

      <motion.div style={{ opacity: fade }} className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-ivory sm:pb-24">
        <motion.p {...show(0.3)} className="eyebrow text-beige">
          Together with their families
        </motion.p>

        <h1 className="mt-5 flex flex-col items-center font-serif font-light leading-[0.95] sm:flex-row sm:items-baseline sm:gap-6">
          <motion.span {...show(0.5)} className="block text-[15vw] italic sm:text-7xl lg:text-[7.5rem]">
            {bride.first}
          </motion.span>
          <motion.span {...show(0.75)} className="block font-serif text-4xl italic text-champagne sm:text-6xl">
            &amp;
          </motion.span>
          <motion.span {...show(0.95)} className="block text-[15vw] italic sm:text-7xl lg:text-[7.5rem]">
            {groom.first}
          </motion.span>
        </h1>

        <motion.div {...show(1.2)}>
          <Divider className="mx-auto mt-7 text-champagne" width={200} />
        </motion.div>

        <motion.p {...show(1.35)} className="mt-5 font-serif text-xl tracking-wide sm:text-2xl">
          {longDate(ceremony.start, timeZone)}
        </motion.p>
        <motion.p {...show(1.45)} className="mt-2 eyebrow text-beige/90">
          {ceremony.venue.name} · Chennai
        </motion.p>
        <motion.p {...show(1.6)} className="mx-auto mt-6 max-w-md font-serif text-lg italic text-ivory/80">
          {tagline}
        </motion.p>

        <motion.button
          {...show(2)}
          onClick={() => scrollToId('invitation', 70)}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-ivory/70 sm:bottom-9"
          aria-label="Scroll to invitation"
        >
          <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown size={16} strokeWidth={1.2} />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}
