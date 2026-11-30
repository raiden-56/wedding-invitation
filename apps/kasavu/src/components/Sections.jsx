import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarPlus, Navigation } from 'lucide-react';
import { EASE, ImageReveal, Img, Lightbox, Reveal, downloadICS, fullAddress, googleMapsDirections, longDate, timeRange } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { KasavuFrame, Lotus } from './Kerala.jsx';

export const toEvent = (e) => ({
  title: `${e.name} · ${wedding.bride.first} & ${wedding.groom.first}`,
  start: e.start,
  end: e.end,
  description: e.text,
  location: `${e.venue.area}, ${fullAddress(e.venue)}`,
});

export function Btn({ href, onClick, icon: Icon, children, solid = false, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] transition duration-300 ${
    solid ? 'bg-leaf text-kasavu hover:bg-teak' : 'border border-zari text-teak hover:bg-zari hover:text-kasavu'
  }`;
  const inner = (
    <>
      {Icon && <Icon size={15} strokeWidth={1.6} />}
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

export function Heading({ eyebrow, title, malayalam, light = false }) {
  return (
    <div className="text-center">
      {malayalam && (
        <Reveal>
          <p className={`font-mal text-xl ${light ? 'text-zari-light' : 'text-kumkum'}`}>{malayalam}</p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <p className={`eyebrow mt-2 ${light ? 'text-zari-light' : 'text-zari'}`}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={`mt-3 font-display text-4xl sm:text-6xl ${light ? 'text-kasavu' : 'text-teak'}`}>{title}</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <Lotus className={`mx-auto mt-5 h-8 ${light ? 'text-zari-light' : 'text-zari'}`} />
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const { bride, groom, timeZone, hero, malayalamTitle, tagline } = wedding;
  const show = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.2, ease: EASE, delay: d } });

  return (
    <section id="top" ref={ref} className="relative grid min-h-[100svh] md:grid-cols-[1.1fr_1fr]">
      <div className="relative h-[62svh] overflow-hidden md:h-auto">
        <motion.div style={{ y }} className="absolute inset-[-10%_0]">
          <motion.div className="h-full w-full" initial={{ scale: 1.15 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.4, ease: EASE }}>
            <Img src={hero.photo} alt={hero.alt} priority sizes="(min-width: 768px) 55vw, 100vw" className="h-full w-full object-cover object-[50%_25%]" />
          </motion.div>
        </motion.div>
        <div className="kasavu-band absolute inset-x-0 bottom-0 md:hidden" />
        <div className="kasavu-band-v absolute inset-y-0 right-0 hidden md:block" />
      </div>
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center md:px-12">
        <motion.p {...show(0.3)} className="font-mal text-3xl text-kumkum">
          {malayalamTitle}
        </motion.p>
        <motion.p {...show(0.4)} className="eyebrow mt-3 text-zari">
          The wedding of
        </motion.p>
        <motion.h1 {...show(0.55)} className="mt-6 font-display text-6xl leading-tight text-teak sm:text-7xl">
          {bride.first}
          <span className="block text-3xl text-zari">weds</span>
          {groom.first}
        </motion.h1>
        <motion.div {...show(0.8)}>
          <Lotus className="mx-auto mt-6 h-8 text-zari" />
          <p className="mt-5 font-display text-xl text-teak">{longDate(mainEvent.start, timeZone)}</p>
          <p className="mt-1 text-teak/70">
            Muhurtham {timeRange(mainEvent.start, mainEvent.end, timeZone)}
          </p>
          <p className="eyebrow mt-3 text-leaf">{mainEvent.venue.name}</p>
          <p className="mx-auto mt-6 max-w-sm text-teak/70">{tagline}</p>
        </motion.div>
      </div>
    </section>
  );
}

export function Invitation() {
  const { families, bride, groom, invocation, timeZone, malayalamInvite } = wedding;
  return (
    <section id="invitation" className="bg-mundu px-5 py-24 sm:py-32">
      <Reveal className="relative mx-auto max-w-3xl bg-kasavu px-6 py-16 text-center shadow-[0_30px_70px_-40px_rgba(74,53,32,.6)] sm:px-14">
        <div className="kasavu-band absolute inset-x-0 top-2" />
        <div className="kasavu-band absolute inset-x-0 bottom-2" />
        <p className="font-display text-lg text-kumkum">{invocation}</p>
        <Lotus className="mx-auto mt-4 h-8 text-zari" />
        <p className="mt-6 text-lg">{families.bride.names}</p>
        <p className="text-sm text-teak/60">{families.bride.place}</p>
        <p className="mx-auto mt-6 max-w-md font-display text-lg italic text-teak/80">request the pleasure of your presence with family at the marriage of their {families.bride.relation}</p>
        <h2 className="mt-6 font-display text-5xl text-leaf sm:text-6xl">{bride.full}</h2>
        <p className="my-4 eyebrow text-zari">with</p>
        <h2 className="font-display text-5xl text-leaf sm:text-6xl">{groom.full}</h2>
        <p className="mt-6 text-lg">
          {families.groom.relation} of {families.groom.names}
        </p>
        <p className="text-sm text-teak/60">{families.groom.place}</p>
        <div className="mx-auto mt-10 max-w-md border-y border-zari/40 py-6">
          <p className="font-display text-2xl">{longDate(mainEvent.start, timeZone)}</p>
          <p className="mt-1 text-teak/70">Muhurtham {timeRange(mainEvent.start, mainEvent.end, timeZone)}</p>
          <p className="mt-1 text-teak/70">
            {mainEvent.venue.area}, {mainEvent.venue.name}
          </p>
        </div>
        <p className="mt-8 font-mal text-xl text-kumkum">{malayalamInvite}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn solid href={googleMapsDirections(mainEvent.venue)} icon={Navigation}>
            Directions
          </Btn>
          <Btn icon={CalendarPlus} onClick={() => downloadICS(toEvent(mainEvent), 'lakshmi-arjun-muhurtham.ics')}>
            Add to calendar
          </Btn>
        </div>
      </Reveal>
    </section>
  );
}

/** The story on palm-leaf manuscripts (thaliyola). */
export function Story() {
  return (
    <section id="story" className="px-5 py-24 sm:py-32">
      <Heading malayalam="നമ്മുടെ കഥ" eyebrow="Written on palm leaves" title="Our Story" />
      <div className="mx-auto mt-16 max-w-5xl space-y-10">
        {wedding.story.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: EASE }}
            className={`ola relative flex flex-col items-center gap-6 rounded-[18px] p-5 shadow-[0_20px_40px_-25px_rgba(74,53,32,.7)] sm:flex-row sm:p-6 ${i % 2 ? 'sm:flex-row-reverse' : ''}`}
          >
            <span className="absolute left-6 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-teak/60 sm:block" />
            <span className="absolute right-6 top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-teak/60 sm:block" />
            <div className="h-48 w-full shrink-0 overflow-hidden rounded-xl sm:h-44 sm:w-64">
              <Img src={s.photo} alt={s.title} sizes="(min-width: 640px) 256px, 90vw" widths={[480, 768]} className="h-full w-full object-cover" />
            </div>
            <div className={`text-center sm:px-6 ${i % 2 ? 'sm:text-right' : 'sm:text-left'}`}>
              <p className="font-display text-4xl text-zari">{s.year}</p>
              <h3 className="mt-1 font-display text-2xl text-teak">{s.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-teak/80">{s.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Gallery() {
  const [index, setIndex] = useState(null);
  const images = wedding.gallery;
  return (
    <section id="gallery" className="bg-leaf px-5 py-24 sm:py-32">
      <Heading malayalam="ഓർമ്മകൾ" eyebrow="Moments to treasure" title="Gallery" light />
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
        {images.map((img, i) => (
          <button key={img.src} onClick={() => setIndex(i)} className={`group text-left ${i % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`} aria-label={`Open photo: ${img.caption}`}>
            <KasavuFrame className="h-full">
              <ImageReveal from="bottom" delay={(i % 4) * 0.08} className={`overflow-hidden ${i % 5 === 0 ? 'aspect-square md:aspect-auto md:h-[calc(100%-2.5rem)]' : 'aspect-square'}`}>
                <Img src={img.src} alt={img.caption} sizes="(min-width: 768px) 25vw, 50vw" widths={[400, 640, 960]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </ImageReveal>
              <p className="px-1 pb-5 pt-3 font-display text-sm text-teak">{img.caption}</p>
            </KasavuFrame>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-teak/[.97] text-kasavu', caption: 'font-display text-2xl text-kasavu', meta: 'text-zari-light' }} />
    </section>
  );
}
