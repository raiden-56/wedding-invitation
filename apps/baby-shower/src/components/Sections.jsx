import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, MapPin, Navigation } from 'lucide-react';
import {
  EASE,
  Floaters,
  ImageReveal,
  Img,
  Lightbox,
  Reveal,
  appleMapsDirections,
  dashboardUrl,
  dayNum,
  downloadICS,
  fullAddress,
  googleCalendarUrl,
  googleMapsDirections,
  longDate,
  monthName,
  useCopyToClipboard,
  useCountdown,
  weekday,
} from '@wedding/shared';
import { event } from '../data/event.js';
import { FloralSprig, Footprints, Mobile, Teddy } from './BabyArt.jsx';

const ics = () => ({
  title: `${event.ceremonyName} · ${event.parents.mother} & ${event.parents.father}`,
  start: event.start,
  end: event.end,
  description: `${event.altNames}. Muhurtham ${event.muhurtham}. ${event.note}`,
  location: `${event.venue.area}, ${fullAddress(event.venue)}`,
});

export function Btn({ href, onClick, icon: Icon, children, soft = false, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition duration-300 ${
    soft ? 'bg-white text-ink ring-1 ring-ink/15 hover:bg-sky' : 'bg-ink text-ivory hover:bg-rose'
  }`;
  const inner = (
    <>
      {Icon && <Icon size={15} />}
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
        <p className="eyebrow text-blue">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-3 font-serif text-4xl text-ink sm:text-6xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <FloralSprig className="mx-auto mt-4 h-10" />
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.1, ease: EASE, delay: d } });
  return (
    <section id="top" className="cotton relative overflow-hidden pt-20">
      <Floaters kind="balloons" count={7} colors={['#f8d5e0', '#cfe4f5', '#d9ccf0']} size={[26, 40]} />
      <Floaters kind="stars" count={14} colors={['#f6e3a8', '#cfe4f5', '#f8d5e0']} size={[8, 16]} />
      <Mobile className="absolute left-1/2 top-16 h-28 -translate-x-1/2 sm:h-36" />
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2 md:pt-16">
        <div className="text-center md:text-left">
          <motion.p {...show(0.3)} className="eyebrow text-rose">
            {event.ceremonyName} · {event.altNames}
          </motion.p>
          <motion.h1 {...show(0.45)} className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">
            {event.heroTitle}
          </motion.h1>
          <motion.p {...show(0.6)} className="mt-5 font-script text-5xl text-rose">
            {event.parents.mother} &amp; {event.parents.father}
          </motion.p>
          <motion.p {...show(0.75)} className="mt-4 font-serif text-2xl">
            {longDate(event.start, event.timeZone)}
          </motion.p>
          <motion.p {...show(0.8)} className="eyebrow mt-2 text-blue">
            {event.venue.name}
          </motion.p>
        </div>
        <motion.div {...show(0.4)} className="relative mx-auto w-full max-w-md">
          <div className="aspect-[4/5] overflow-hidden rounded-[45%_45%_2rem_2rem] border-[10px] border-white shadow-[0_30px_60px_-30px_rgba(90,74,99,.5)]">
            <Img src={event.hero.photo} alt={event.hero.alt} priority sizes="(min-width: 768px) 45vw, 90vw" className="h-full w-full object-cover" />
          </div>
          <Teddy className="absolute -bottom-6 -left-6 h-28 drop-shadow-lg sm:h-36" />
        </motion.div>
      </div>
    </section>
  );
}

export function Invitation() {
  return (
    <section id="invitation" className="px-5 py-24 sm:py-32">
      <Reveal className="relative mx-auto max-w-3xl rounded-[2.5rem] border border-pink bg-white px-6 py-14 text-center shadow-[0_30px_70px_-45px_rgba(90,74,99,.6)] sm:px-14">
        <FloralSprig className="absolute -top-6 left-1/2 h-12 -translate-x-1/2" />
        <p className="eyebrow text-blue">With joy and gratitude</p>
        <p className="mx-auto mt-6 max-w-xl font-serif text-xl italic leading-relaxed">{event.invitation}</p>
        <h2 className="mt-8 font-script text-6xl text-rose">{event.parents.full}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {event.grandparents.map((g) => (
            <div key={g.side}>
              <p className="eyebrow text-[10px] text-blue">{g.side}</p>
              <p className="mt-1 font-serif text-lg">{g.names}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/70">Hosted with love by {event.hosts}</p>
        <div className="mx-auto mt-8 grid max-w-xl gap-4 rounded-2xl bg-sky/40 p-5 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-[10px] text-blue">Date</p>
            <p className="font-serif text-lg">{longDate(event.start, event.timeZone)}</p>
          </div>
          <div>
            <p className="eyebrow text-[10px] text-blue">Muhurtham</p>
            <p className="font-serif text-lg">{event.muhurtham}</p>
          </div>
          <div>
            <p className="eyebrow text-[10px] text-blue">Venue</p>
            <p className="font-serif text-lg">{event.venue.name}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-ink/70">{fullAddress(event.venue)}</p>
      </Reveal>
    </section>
  );
}

export function Story() {
  const s = event.story;
  return (
    <section id="story" className="cotton px-5 py-24 sm:py-32">
      <Heading eyebrow="Our little one" title={s.title} />
      <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="relative grid grid-cols-2 gap-4">
          {s.photos.map((p, i) => (
            <ImageReveal key={p} from="bottom" delay={i * 0.15} className={`overflow-hidden rounded-[2rem] ${i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-square'}`}>
              <Img src={p} alt="" sizes="(min-width: 768px) 30vw, 50vw" widths={[480, 768, 1080]} className="h-full w-full object-cover" />
            </ImageReveal>
          ))}
          <Footprints className="absolute -right-4 -top-8 h-16 rotate-12 text-rose/70" />
        </div>
        <div>
          {s.text.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className={`font-serif text-2xl leading-relaxed ${i === 0 ? 'italic text-rose' : ''} ${i ? 'mt-5' : ''}`}>{t}</p>
            </Reveal>
          ))}
          <Reveal delay={0.4} className="mt-8 flex items-center gap-4">
            <Teddy className="h-20" />
            <p className="font-script text-4xl text-blue">Arriving soon…</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [index, setIndex] = useState(null);
  const images = event.gallery;
  return (
    <section id="gallery" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="Precious moments" title="Our Gallery" />
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((m, i) => (
          <button key={m.src} onClick={() => setIndex(i)} className={`group text-left ${i % 4 === 0 ? 'md:row-span-2' : ''}`} aria-label={`Open photo: ${m.caption}`}>
            <ImageReveal from={i % 2 ? 'right' : 'left'} delay={(i % 3) * 0.08} className={`overflow-hidden rounded-3xl bg-pink/40 ${i % 4 === 0 ? 'aspect-[3/4] md:aspect-auto md:h-[calc(100%-2rem)]' : 'aspect-square'}`}>
              <Img src={m.src} alt={m.caption} sizes="(min-width: 768px) 33vw, 50vw" widths={[400, 640, 960]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </ImageReveal>
            <p className="mt-2 font-script text-2xl text-ink">{m.caption}</p>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-ink/95 text-ivory', caption: 'font-script text-4xl text-pink', meta: 'text-sky' }} />
    </section>
  );
}

export function Ceremony() {
  const [copied, copy] = useCopyToClipboard();
  const v = event.venue;
  return (
    <section id="ceremony" className="cotton px-5 py-24 sm:py-32">
      <Heading eyebrow="Ceremony details" title={event.ceremonyName} />
      <Reveal className="mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-[2.5rem] bg-white shadow-[0_30px_70px_-45px_rgba(90,74,99,.6)] md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col items-center justify-center bg-gradient-to-br from-pink to-lavender p-10 text-center">
          <p className="eyebrow text-ink/70">{weekday(event.start, event.timeZone)}</p>
          <p className="font-serif text-8xl leading-none">{dayNum(event.start, event.timeZone)}</p>
          <p className="font-script text-4xl">{monthName(event.start, event.timeZone)}</p>
          <p className="eyebrow mt-4 text-ink/70">Muhurtham</p>
          <p className="font-serif text-xl">{event.muhurtham}</p>
        </div>
        <div className="p-8 sm:p-10">
          <p className="eyebrow text-blue">{event.altNames}</p>
          <h3 className="mt-2 font-serif text-3xl">{v.name}</h3>
          <p className="text-ink/70">{v.area}</p>
          <p className="mt-4 flex gap-2 text-ink/80">
            <MapPin size={18} className="mt-0.5 shrink-0 text-rose" /> {v.address}
          </p>
          <p className="mt-4 rounded-xl bg-sky/40 p-3 text-sm">{event.note}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Btn href={googleMapsDirections(v)} icon={Navigation}>
              Google Maps
            </Btn>
            <Btn href={appleMapsDirections(v)} icon={MapPin} soft>
              Apple Maps
            </Btn>
            <Btn onClick={() => downloadICS(ics(), 'seemantham-priya-karthik.ics')} icon={CalendarPlus} soft>
              Add to calendar
            </Btn>
            <Btn onClick={() => copy(fullAddress(v))} icon={copied ? Check : Copy} soft aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </Btn>
          </div>
          <a href={googleCalendarUrl(ics())} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-ink/60 underline underline-offset-4">
            or add to Google Calendar
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Countdown() {
  const t = useCountdown(event.start);
  return (
    <section className="px-5 py-20 text-center">
      <Reveal>
        <p className="font-script text-5xl text-rose">Counting the days</p>
      </Reveal>
      {t.done ? (
        <p className="mt-8 font-serif text-4xl">The celebration is today!</p>
      ) : (
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-4">
          {[
            [t.days, 'Days', 'bg-pink'],
            [t.hours, 'Hours', 'bg-sky'],
            [t.minutes, 'Minutes', 'bg-lavender'],
            [t.seconds, 'Seconds', 'bg-[#f6e3a8]'],
          ].map(([v, l, bg]) => (
            <div key={l} className={`rounded-[2rem] ${bg} px-3 py-7`}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p key={v} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.3, opacity: 0 }} className="font-serif text-5xl tabular-nums">
                  {String(v).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
              <p className="eyebrow mt-1 text-[10px]">{l}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function Blessings() {
  return (
    <section id="blessings" className="relative overflow-hidden bg-gradient-to-br from-lavender via-pink to-sky px-5 py-28 text-center">
      <Floaters kind="petals" count={14} colors={['#ffffff', '#fdeef2']} size={[10, 16]} />
      <Reveal className="relative mx-auto max-w-3xl">
        <FloralSprig className="mx-auto h-12" />
        <p className="mt-6 font-serif text-3xl italic leading-relaxed sm:text-5xl">{event.blessing}</p>
        <FloralSprig className="mx-auto mt-6 h-12 rotate-180" />
      </Reveal>
    </section>
  );
}

export function Final() {
  return (
    <>
      <section className="cotton relative overflow-hidden px-5 py-28 text-center">
        <Mobile className="mx-auto h-32" />
        <Reveal>
          <h2 className="mt-6 font-serif text-5xl sm:text-6xl">{event.closing}</h2>
          <p className="mt-4 font-script text-5xl text-rose">{event.parents.full}</p>
          <p className="eyebrow mt-4 text-blue">{longDate(event.start, event.timeZone)}</p>
          <div className="mt-8 flex items-end justify-center gap-4">
            <Teddy className="h-28" />
            <Footprints className="h-14 text-rose" />
          </div>
        </Reveal>
      </section>
      <footer className="bg-ivory px-6 py-8 text-center text-xs uppercase tracking-[0.2em] text-ink/60">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-rose">
          <ArrowLeft size={13} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}
