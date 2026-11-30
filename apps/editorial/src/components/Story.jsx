import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Img } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ImageReveal, Line, Reveal, SectionLabel } from './ui.jsx';

function Chapter({ c, i }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imageRight = i % 2 === 1;

  return (
    <article ref={ref} className="grid items-center gap-10 md:grid-cols-12 md:gap-6">
      <ImageReveal
        from={imageRight ? 'right' : 'left'}
        className={`aspect-[4/5] bg-sand md:col-span-7 ${imageRight ? 'md:order-2 md:col-start-6' : ''}`}
      >
        <Img src={c.photo} alt={c.title} sizes="(min-width: 768px) 58vw, 100vw" className="h-full w-full object-cover saturate-[.85]" />
      </ImageReveal>

      <motion.div
        style={{ y: textY }}
        className={`md:col-span-4 ${imageRight ? 'md:order-1 md:col-start-1' : 'md:col-start-9'}`}
      >
        <Reveal>
          <p className="display text-7xl italic leading-none text-stone/70 sm:text-8xl">{c.numeral}.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="kicker mt-6 text-smoke">{c.when}</p>
        </Reveal>
        <h3 className="display mt-4 text-4xl leading-[1.05] sm:text-5xl">
          <Line delay={0.15}>{c.title}</Line>
        </h3>
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-sm text-base leading-[1.8] text-smoke">{c.text}</p>
        </Reveal>
      </motion.div>
    </article>
  );
}

export default function Story() {
  return (
    <section id="story" className="bg-ivory px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel no="02" title="Our Story" />
        <h2 className="display mt-12 max-w-4xl text-6xl leading-[0.95] sm:text-8xl">
          <Line>Four chapters,</Line>
          <Line delay={0.1} className="italic text-smoke">
            one story.
          </Line>
        </h2>
        <div className="mt-24 space-y-32 sm:mt-36 sm:space-y-48">
          {wedding.story.map((c, i) => (
            <Chapter key={c.title} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
