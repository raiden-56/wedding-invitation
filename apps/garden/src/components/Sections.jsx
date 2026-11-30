import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, CalendarPlus, MapPin } from 'lucide-react';
import {
  EASE,
  Img,
  Lightbox,
  Reveal,
  downloadICS,
  fullAddress,
  googleMapsDirections,
  longDate,
  scrollToId,
  time,
} from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Blossom, LeafDivider, Sprig } from './Botanicals.jsx';
import { Btn, Heading } from './ui.jsx';

export const toEvent = (e) => ({
  title: `${e.name} · ${wedding.bride.first} & ${wedding.groom.first}`,
  start: e.start,
  end: e.end,
  description: `${e.text} Dress: ${e.dress}.`,
  location: `${e.venue.area}, ${fullAddress(e.venue)}`,
});

export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const { bride, groom, timeZone, tagline, hero } = wedding;
  const show = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.1, ease: EASE, delay: d } });

  return (
    <section id="top" ref={ref} className="wash relative overflow-hidden pt-24 sm:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 md:min-h-[calc(100svh-7rem)] md:grid-cols-2 md:gap-16">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p {...show(0.3)} className="font-script text-3xl text-rose sm:text-4xl">
            We’re getting married
          </motion.p>
          <h1 className="mt-4 font-display text-6xl leading-[0.95] text-sage-deep sm:text-7xl lg:text-8xl">
            <motion.span {...show(0.45)} className="block">
              {bride.first}
            </motion.span>
            <motion.span {...show(0.6)} className="block font-script text-5xl text-rose sm:text-6xl">
              &amp;
            </motion.span>
            <motion.span {...show(0.75)} className="block">
              {groom.first}
            </motion.span>
          </h1>
          <motion.div {...show(0.9)}>
            <LeafDivider className="mx-auto mt-6 w-44 text-sage md:mx-0" />
            <p className="mt-5 font-display text-xl italic text-moss">{longDate(mainEvent.start, timeZone)}</p>
            <p className="eyebrow mt-2 text-sage">
              {mainEvent.venue.name} · Jaipur
            </p>
            <p className="mx-auto mt-6 max-w-sm text-base leading-relaxed text-moss/75 md:mx-0">{tagline}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Btn onClick={() => scrollToId('rsvp', 64)}>RSVP</Btn>
              <Btn variant="outline" onClick={() => scrollToId('events', 64)}>
                See the events
              </Btn>
            </div>
          </motion.div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-md md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[10px] border-cream shadow-[0_40px_80px_-40px_rgba(63,82,67,.6)]"
          >
            <motion.div style={{ y }} className="absolute inset-[-8%_0]">
              <Img src={hero.photo} alt={hero.alt} priority sizes="(min-width: 768px) 45vw, 90vw" className="h-full w-full object-cover" />
            </motion.div>
          </motion.div>
          <Sprig className="absolute -left-10 bottom-4 h-56 -rotate-12 text-sage sm:-left-16 sm:h-72" />
          <Sprig className="absolute -right-8 top-6 h-44 rotate-[200deg] text-sage-deep/70 sm:-right-12 sm:h-56" />
          <Blossom className="absolute -right-2 bottom-10 h-14 w-14 text-blush" />
          <Blossom className="absolute left-6 top-10 h-10 w-10 text-blush" />
        </div>
      </div>
    </section>
  );
}

export function Invitation() {
  const { families, bride, groom, invitationText, timeZone } = wedding;
  return (
    <section id="invitation" className="px-5 py-24 sm:py-32">
      <Reveal className="relative mx-auto max-w-3xl rounded-[2.5rem] bg-linen px-6 py-16 text-center shadow-[0_30px_60px_-40px_rgba(63,82,67,.5)] sm:px-16">
        <Sprig className="absolute -left-6 -top-10 h-40 -rotate-45 text-sage" />
        <Sprig className="absolute -bottom-10 -right-6 h-40 rotate-[135deg] text-sage" />
        <p className="eyebrow text-sage">The invitation</p>
        <p className="mx-auto mt-6 max-w-lg font-display text-lg italic leading-relaxed text-moss/80 sm:text-xl">{invitationText}</p>
        <h2 className="mt-8 font-script text-6xl text-sage-deep sm:text-7xl">{bride.full}</h2>
        <p className="mt-2 text-sm text-moss/70">
          {families.bride.label} {families.bride.names}
        </p>
        <p className="my-5 font-display text-2xl italic text-rose">with</p>
        <h2 className="font-script text-6xl text-sage-deep sm:text-7xl">{groom.full}</h2>
        <p className="mt-2 text-sm text-moss/70">
          {families.groom.label} {families.groom.names}
        </p>
        <LeafDivider className="mx-auto my-10 w-44 text-sage" />
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-sage">Date</p>
            <p className="mt-2 font-display text-xl">{longDate(mainEvent.start, timeZone)}</p>
          </div>
          <div>
            <p className="eyebrow text-sage">Pheras</p>
            <p className="mt-2 font-display text-xl">{time(mainEvent.start, timeZone)}</p>
          </div>
          <div>
            <p className="eyebrow text-sage">Venue</p>
            <p className="mt-2 font-display text-xl">{mainEvent.venue.name}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn href={googleMapsDirections(mainEvent.venue)} icon={MapPin}>
            Directions
          </Btn>
          <Btn variant="outline" icon={CalendarPlus} onClick={() => downloadICS(toEvent(mainEvent), 'ananya-rohan-pheras.ics')}>
            Add to calendar
          </Btn>
        </div>
      </Reveal>
    </section>
  );
}

export function Story() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <section id="story" className="overflow-hidden bg-sage-deep py-24 text-cream sm:py-32">
      <div className="px-5">
        <Heading eyebrow="How it grew" title="Our" script="Love Story" light />
      </div>
      <div ref={track} className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 sm:px-[max(1.25rem,calc((100vw-72rem)/2))]">
        {wedding.story.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
            className="w-[82vw] max-w-sm shrink-0 snap-center rounded-[2rem] bg-cream p-3 text-moss shadow-xl sm:w-[380px]"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Img src={s.photo} alt={s.title} sizes="380px" widths={[480, 768]} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
            </div>
            <div className="px-4 pb-5 pt-6">
              <p className="font-script text-3xl text-rose">{s.year}</p>
              <h3 className="mt-1 font-display text-3xl text-sage-deep">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-moss/75">{s.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button onClick={() => scroll(-1)} aria-label="Previous chapter" className="grid h-12 w-12 place-items-center rounded-full border border-cream/40 transition hover:bg-cream hover:text-moss">
          <ArrowLeft size={18} />
        </button>
        <button onClick={() => scroll(1)} aria-label="Next chapter" className="grid h-12 w-12 place-items-center rounded-full border border-cream/40 transition hover:bg-cream hover:text-moss">
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

const tilts = [-4, 3, -2, 5, -3, 2, -5, 3];

export function Gallery() {
  const [index, setIndex] = useState(null);
  const images = wedding.gallery;
  return (
    <section id="gallery" className="wash px-5 py-24 sm:py-32">
      <Heading eyebrow="Pressed memories" title="Our" script="Polaroids" />
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-5 sm:gap-8 md:grid-cols-4">
        {images.map((img, i) => (
          <motion.button
            key={img.src}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
            whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE, delay: (i % 4) * 0.08 }}
            className={`relative bg-white p-2.5 pb-12 text-left shadow-[0_20px_40px_-20px_rgba(47,58,49,.45)] sm:p-3 sm:pb-14 ${i % 2 ? 'md:mt-10' : ''}`}
            aria-label={`Open photo: ${img.caption}`}
          >
            <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-[-4deg] bg-blush/70" />
            <div className="aspect-square overflow-hidden bg-linen">
              <Img src={img.src} alt={img.caption} sizes="(min-width: 768px) 25vw, 50vw" widths={[400, 640, 900]} className="h-full w-full object-cover" />
            </div>
            <p className="absolute inset-x-3 bottom-3 truncate text-center font-script text-xl text-sage-deep sm:text-2xl">{img.caption}</p>
          </motion.button>
        ))}
      </div>
      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
        theme={{ backdrop: 'bg-moss/[.97] text-cream', caption: 'font-script text-4xl text-blush', meta: 'text-sage-light' }}
      />
    </section>
  );
}

