import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Img } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ArchOutline } from './Ornaments.jsx';
import { Heading, Reveal, ease } from './ui.jsx';

function Milestone({ m, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const right = i % 2 === 1;

  return (
    <div ref={ref} className="relative grid gap-10 pl-12 md:grid-cols-2 md:gap-20 md:pl-0">
      {/* node on the line */}
      <motion.span
        initial={{ scale: 0, rotate: 45 }}
        whileInView={{ scale: 1, rotate: 45 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease }}
        className="absolute left-[13px] top-10 z-10 h-4 w-4 border border-gold bg-wine-900 shadow-[0_0_20px_rgba(212,175,106,.6)] md:left-1/2 md:-ml-2"
      />

      <motion.div
        initial={{ opacity: 0, x: right ? 60 : -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.3, ease }}
        className={`relative ${right ? 'md:order-2' : ''}`}
      >
        <div className="relative mx-auto aspect-[5/7] w-full max-w-sm">
          <div className="absolute inset-0 overflow-hidden bg-wine-800" style={{ clipPath: 'url(#arch)' }}>
            <motion.div style={{ y: imgY }} className="absolute inset-[-10%_0]">
              <Img src={m.photo} alt={m.title} sizes="(min-width: 768px) 384px, 90vw" widths={[480, 768, 1080]} className="h-full w-full object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-wine-950/50 to-transparent" />
          </div>
          <ArchOutline className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-gold/60" />
        </div>
      </motion.div>

      <div className={`flex flex-col justify-center ${right ? 'md:order-1 md:items-end md:text-right' : ''}`}>
        <Reveal>
          <p className="font-display text-5xl text-gold/25 sm:text-7xl">{String(i + 1).padStart(2, '0')}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label mt-2 text-gold">
            {m.year} · {m.place}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <h3 className="mt-4 font-display text-3xl leading-tight text-ivory sm:text-4xl">{m.title}</h3>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-5 max-w-md font-serif text-xl leading-relaxed text-cream/80">{m.text}</p>
        </Reveal>
      </div>
    </div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="journey" className="velvet relative overflow-hidden px-5 py-24 sm:px-8 sm:py-36">
      <Heading eyebrow="A love written in the stars" title="Our Journey" />
      <div ref={ref} className="relative mx-auto mt-20 max-w-6xl space-y-28 sm:mt-28 sm:space-y-36">
        {/* timeline rail */}
        <div className="absolute bottom-0 left-[20px] top-0 w-px bg-gold/15 md:left-1/2">
          <motion.div style={{ scaleY: line }} className="h-full w-full origin-top bg-gradient-to-b from-gold via-gold-light to-gold" />
        </div>
        {wedding.journey.map((m, i) => (
          <Milestone key={m.title} m={m} i={i} />
        ))}
      </div>
    </section>
  );
}
