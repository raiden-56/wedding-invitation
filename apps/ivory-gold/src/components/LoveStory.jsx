import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Img } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ImageReveal, Reveal, SectionHeading } from './ui.jsx';

function Chapter({ chapter, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, '0');

  return (
    <article ref={ref} className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
      <div className={`relative md:col-span-6 ${flip ? 'md:order-2 md:col-start-7' : 'md:col-start-1'}`}>
        <motion.div style={{ y }} className={`absolute -inset-3 hidden rounded-t-full border border-gold/40 md:block ${flip ? '-left-6' : 'left-6'}`} />
        <ImageReveal className="relative mx-auto aspect-[4/5] w-[86%] overflow-hidden rounded-t-full bg-beige md:w-full">
          <Img
            src={chapter.photo}
            alt={chapter.title}
            sizes="(min-width: 768px) 45vw, 86vw"
            widths={[480, 768, 1080, 1440]}
            className="h-full w-full object-cover"
          />
        </ImageReveal>
      </div>

      <div className={`relative md:col-span-5 ${flip ? 'md:order-1 md:col-start-1 md:text-right' : 'md:col-start-8'}`}>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-16 select-none font-serif text-[9rem] font-light leading-none text-transparent [-webkit-text-stroke:1px_rgba(176,141,76,.35)] sm:text-[11rem] ${
            flip ? 'right-0' : 'left-0'
          }`}
        >
          {num}
        </span>
        <Reveal>
          <p className="eyebrow relative text-gold">Chapter {num}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="relative mt-4 font-serif text-4xl font-light italic text-ink sm:text-5xl">{chapter.title}</h3>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-umber/70">{chapter.when}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className={`mt-6 max-w-md font-serif text-xl leading-relaxed text-umber ${flip ? 'md:ml-auto' : ''}`}>{chapter.text}</p>
        </Reveal>
      </div>
    </article>
  );
}

export default function LoveStory() {
  return (
    <section id="story" className="paper-cream relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading eyebrow="Chapters of us" title="Our Love" accent="Story" />
      <div className="mx-auto mt-20 max-w-6xl space-y-28 sm:mt-28 sm:space-y-40">
        {wedding.story.map((c, i) => (
          <Chapter key={c.title} chapter={c} index={i} />
        ))}
      </div>
    </section>
  );
}
