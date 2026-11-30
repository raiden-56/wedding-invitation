import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarPlus, Navigation } from 'lucide-react';
import { EASE, Img, Lightbox, Reveal, downloadICS, fullAddress, googleMapsDirections, longDate, time } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Moon, Sparkle } from './Sky.jsx';

export const toEvent = (e) => ({
  title: `${e.name} · ${wedding.bride.first} & ${wedding.groom.first}`,
  start: e.start,
  end: e.end,
  description: `${e.text} Dress: ${e.dress}.`,
  location: `${e.venue.area}, ${fullAddress(e.venue)}`,
});

export function Btn({ href, onClick, icon: Icon, children, gold = false, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[11px] uppercase tracking-[0.25em] transition-all duration-500 ${
    gold ? 'bg-gold text-night hover:shadow-[0_0_30px_rgba(232,201,135,.6)]' : 'border border-silver/30 text-silver hover:border-gold hover:text-gold'
  }`;
  const inner = (
    <>
      {Icon && <Icon size={14} strokeWidth={1.5} />}
      {children}
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {inner}
    </button>
  );
}

export function Heading({ eyebrow, title }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className="eyebrow text-gold">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-thin text-5xl tracking-[0.06em] text-ivory sm:text-7xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.2} className="mt-6 flex items-center justify-center gap-3 text-gold">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
        <Sparkle className="h-3 w-3" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const { bride, groom, timeZone, tagline, hero } = wedding;
  const show = (d) => ({ initial: { opacity: 0, y: 30, filter: 'blur(10px)' }, animate: ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}, transition: { duration: 1.6, ease: EASE, delay: d } });

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Img src={hero.photo} alt={hero.alt} priority className="h-full w-full object-cover object-[50%_30%]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-indigo/40 to-night" />
      <div className="absolute inset-0 bg-[#1c2550]/30 mix-blend-color" />
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center sm:pb-24">
        <motion.div {...show(0.2)}>
          <Moon phase="full" className="mx-auto h-16 w-16 drop-shadow-[0_0_30px_rgba(232,201,135,.6)]" />
        </motion.div>
        <motion.p {...show(0.4)} className="eyebrow mt-6 text-silver">
          Are getting married under the stars
        </motion.p>
        <motion.h1 {...show(0.6)} className="glow mt-5 font-thin text-[17vw] leading-[0.95] tracking-[0.04em] text-ivory sm:text-8xl lg:text-9xl">
          {bride.first} <span className="font-display text-[0.5em] text-gold">&amp;</span> {groom.first}
        </motion.h1>
        <motion.p {...show(0.9)} className="mt-6 font-display text-xl tracking-[0.2em] text-silver">
          {longDate(mainEvent.start, timeZone)}
        </motion.p>
        <motion.p {...show(1)} className="eyebrow mt-2 text-gold/90">
          Rishikesh · Uttarakhand
        </motion.p>
        <motion.p {...show(1.2)} className="mt-6 max-w-md font-display text-lg text-silver/80">
          {tagline}
        </motion.p>
      </div>
    </section>
  );
}

export function Invitation() {
  const { families, bride, groom, invitationText, timeZone } = wedding;
  return (
    <section id="invitation" className="relative px-5 py-28 sm:py-36">
      <Reveal className="glass relative mx-auto max-w-3xl rounded-3xl px-6 py-16 text-center sm:px-16">
        <Moon phase="half" className="mx-auto h-12 w-12" />
        <p className="mx-auto mt-8 max-w-xl font-display text-lg leading-relaxed text-silver sm:text-xl">{invitationText}</p>
        <h2 className="glow mt-10 font-thin text-6xl text-ivory sm:text-7xl">{bride.full}</h2>
        <p className="mt-2 text-sm text-mist">Daughter of {families.bride}</p>
        <Sparkle className="mx-auto my-6 h-5 w-5 text-gold" />
        <h2 className="glow font-thin text-6xl text-ivory sm:text-7xl">{groom.full}</h2>
        <p className="mt-2 text-sm text-mist">Son of {families.groom}</p>
        <div className="mx-auto mt-12 grid max-w-xl gap-6 border-y border-silver/15 py-8 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-gold">Date</p>
            <p className="mt-2 font-display text-lg text-ivory">{longDate(mainEvent.start, timeZone)}</p>
          </div>
          <div>
            <p className="eyebrow text-gold">Muhurat</p>
            <p className="mt-2 font-display text-lg text-ivory">{time(mainEvent.start, timeZone)}</p>
          </div>
          <div>
            <p className="eyebrow text-gold">Venue</p>
            <p className="mt-2 font-display text-lg text-ivory">{mainEvent.venue.area}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn gold href={googleMapsDirections(mainEvent.venue)} icon={Navigation}>
            Directions
          </Btn>
          <Btn icon={CalendarPlus} onClick={() => downloadICS(toEvent(mainEvent), 'tara-vivaan-wedding.ics')}>
            Add to calendar
          </Btn>
        </div>
      </Reveal>
    </section>
  );
}

/** Chapters joined by a constellation line that draws itself as you scroll. */
export function Constellation() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const story = wedding.story;
  const points = story.map((_, i) => `${i % 2 ? 72 : 28},${(i + 0.5) * (100 / story.length)}`).join(' ');

  return (
    <section id="story" className="px-5 py-28 sm:py-36">
      <Heading eyebrow="Our constellation" title="How the stars aligned" />
      <div ref={ref} className="relative mx-auto mt-20 max-w-5xl">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden="true">
          <motion.polyline points={points} fill="none" stroke="#E8C987" strokeOpacity=".55" strokeWidth=".25" strokeDasharray="0.8 0.8" vectorEffect="non-scaling-stroke" style={{ pathLength: scrollYProgress }} />
        </svg>
        <div className="space-y-20 md:space-y-28">
          {story.map((s, i) => (
            <div key={s.title} className={`relative flex ${i % 2 ? 'md:justify-end' : 'md:justify-start'}`}>
              <motion.article
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.2, ease: EASE }}
                className="glass relative w-full rounded-3xl p-5 md:w-[46%]"
              >
                <span className={`absolute -top-3 hidden h-6 w-6 md:block ${i % 2 ? '-left-3' : '-right-3'}`}>
                  <Sparkle className="h-6 w-6 text-gold drop-shadow-[0_0_10px_#E8C987]" />
                </span>
                <div className="flex items-center gap-5">
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40 sm:h-36 sm:w-36">
                    <Img src={s.photo} alt={s.title} sizes="144px" widths={[300, 480]} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="eyebrow text-gold">{s.star}</p>
                    <h3 className="mt-2 font-display text-2xl text-ivory sm:text-3xl">{s.title}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mist">{s.when}</p>
                  </div>
                </div>
                <p className="mt-5 leading-relaxed text-silver/85">{s.text}</p>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [index, setIndex] = useState(null);
  const images = wedding.gallery;
  return (
    <section id="gallery" className="px-4 py-28 sm:px-8 sm:py-36">
      <Heading eyebrow="Moments under the moon" title="Gallery" />
      <div className="mx-auto mt-16 max-w-6xl columns-2 gap-4 lg:columns-3">
        {images.map((img, i) => (
          <motion.button
            key={img.src}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.1 }}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl ring-1 ring-silver/15"
            aria-label={`Open photo: ${img.caption}`}
          >
            <Img src={img.src} alt={img.caption} sizes="(min-width: 1024px) 33vw, 50vw" widths={[400, 640, 900, 1200]} className="w-full transition-all duration-1000 group-hover:scale-105 group-hover:brightness-110" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-4 text-left font-display text-sm text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:text-base">
              {img.caption}
            </span>
          </motion.button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-night/[.97] text-silver', caption: 'font-display text-2xl text-ivory', meta: 'text-gold' }} />
    </section>
  );
}
