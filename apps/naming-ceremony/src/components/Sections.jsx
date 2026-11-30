import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, MapPin, Navigation, Sparkles } from 'lucide-react';
import {
  EASE,
  Floaters,
  GiftBox,
  ImageReveal,
  Img,
  Lightbox,
  Reveal,
  appleMapsDirections,
  burst,
  dashboardUrl,
  dayNum,
  downloadICS,
  fireworks,
  fullAddress,
  googleMapsDirections,
  longDate,
  monthName,
  useCopyToClipboard,
  useCountdown,
  weekday,
} from '@wedding/shared';
import { event } from '../data/event.js';
import { Corner, Cradle, Marigolds } from './Art.jsx';

const GOLDS = ['#e2c27a', '#b8862e', '#f6e7b8', '#f7d1ba', '#cfe4f5'];
const ics = () => ({
  title: `${event.ceremonyName} · Baby of ${event.parents.mother} & ${event.parents.father}`,
  start: event.start,
  end: event.end,
  description: `Muhurtham ${event.muhurtham}. ${event.note}`,
  location: `${event.venue.area}, ${fullAddress(event.venue)}`,
});

export function Btn({ href, onClick, icon: Icon, children, solid = false, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition duration-300 ${
    solid ? 'bg-gold text-ivory hover:bg-bark' : 'border border-gold text-bark hover:bg-butter'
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
        <p className="eyebrow text-gold">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-3 font-serif text-4xl sm:text-6xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <Marigolds className="mx-auto mt-4 h-8 w-56" />
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.1, ease: EASE, delay: d } });
  return (
    <section id="top" className="sunrise relative overflow-hidden pt-20">
      <Marigolds className="absolute inset-x-0 top-16 h-10 w-full" />
      <Floaters kind="stars" count={12} colors={['#e2c27a', '#f6e7b8', '#cfe4f5']} size={[8, 14]} />
      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
        <div className="text-center md:text-left">
          <motion.p {...show(0.2)} className="eyebrow text-gold">
            {event.altNames}
          </motion.p>
          <motion.h1 {...show(0.35)} className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">
            {event.heroTitle}
          </motion.h1>
          <motion.p {...show(0.5)} className="mt-5 font-script text-5xl text-gold">
            {event.parents.full}
          </motion.p>
          <motion.p {...show(0.6)} className="mt-4 font-serif text-xl italic">
            {event.announcement} ✨
          </motion.p>
          <motion.p {...show(0.7)} className="mt-3 text-lg">
            {event.ceremonyName} · {longDate(event.start, event.timeZone)}
          </motion.p>
        </div>
        <motion.div {...show(0.3)} className="relative mx-auto w-full max-w-md">
          <div className="ornate aspect-square overflow-hidden rounded-full bg-white p-3">
            <div className="h-full w-full overflow-hidden rounded-full">
              <Img src={event.hero.photo} alt={event.hero.alt} priority sizes="(min-width: 768px) 40vw, 90vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <Cradle className="absolute -bottom-8 -right-4 h-28 sm:h-36" />
        </motion.div>
      </div>
    </section>
  );
}

export function Invitation() {
  return (
    <section id="invitation" className="px-5 py-24 sm:py-32">
      <Reveal className="ornate relative mx-auto max-w-3xl rounded-[2rem] bg-white px-6 py-14 text-center sm:px-14">
        <Corner className="absolute left-4 top-4 h-14 text-gold" />
        <Corner className="absolute right-4 top-4 h-14 -scale-x-100 text-gold" />
        <Corner className="absolute bottom-4 left-4 h-14 -scale-y-100 text-gold" />
        <Corner className="absolute bottom-4 right-4 h-14 -scale-100 text-gold" />
        <p className="font-deva text-xl text-gold">{event.invocation}</p>
        <p className="mx-auto mt-6 max-w-xl font-serif text-xl leading-relaxed">{event.invitation}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {event.grandparents.map((g) => (
            <div key={g.side}>
              <p className="eyebrow text-[10px] text-gold">{g.side}</p>
              <p className="mt-1 font-serif text-lg">{g.names}</p>
            </div>
          ))}
        </div>
        <p className="eyebrow mt-8 text-[10px] text-gold">Parents</p>
        <p className="font-script text-5xl">{event.parents.full}</p>
        <div className="mx-auto mt-8 max-w-md border-y border-gold/40 py-5">
          <p className="font-serif text-2xl">{longDate(event.start, event.timeZone)}</p>
          <p className="text-bark/70">Muhurtham {event.muhurtham}</p>
          <p className="text-bark/70">{event.venue.name}, Mysuru</p>
        </div>
      </Reveal>
    </section>
  );
}

export function LittleOne() {
  const b = event.baby;
  return (
    <section id="little-one" className="sunrise px-5 py-24 sm:py-32">
      <Heading eyebrow="The little one" title="Meet Our Little Star" />
      <div className="mx-auto mt-14 grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <ImageReveal from="bottom" className="ornate overflow-hidden rounded-t-full bg-white p-3">
          <div className="aspect-[4/5] overflow-hidden rounded-t-full">
            <Img src={b.photo} alt="Our baby" sizes="(min-width: 768px) 40vw, 90vw" className="h-full w-full object-cover" />
          </div>
        </ImageReveal>
        <Reveal>
          <dl className="grid grid-cols-2 gap-3">
            {b.details.map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white/80 p-4 shadow-sm">
                <dt className="eyebrow text-[10px] text-gold">{k}</dt>
                <dd className="mt-1 font-serif text-lg">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 font-serif text-2xl italic leading-relaxed">“{b.message}”</p>
          <p className="mt-3 font-script text-3xl text-gold">— Amma &amp; Appa</p>
        </Reveal>
      </div>
    </section>
  );
}

export function NameReveal() {
  const r = event.nameReveal;
  const [stage, setStage] = useState('closed');
  if (!r.enabled) return null;
  const reveal = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('shown');
      burst(GOLDS, { spread: 110 });
      fireworks(GOLDS, 1600);
    }, 1100);
  };
  return (
    <section id="name" className="relative overflow-hidden bg-bark px-5 py-24 text-center text-ivory sm:py-32">
      <Floaters kind="stars" count={18} colors={['#e2c27a', '#f6e7b8']} size={[6, 12]} />
      <Reveal>
        <p className="eyebrow text-gold-light">The big name reveal</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Every Little Star Deserves A Beautiful Name</h2>
      </Reveal>
      {r.keepSecret ? (
        <Reveal className="mx-auto mt-12 max-w-md">
          <Cradle className="mx-auto h-48" />
          <p className="mt-6 font-script text-5xl text-gold-light">The Name Will Be Revealed Soon</p>
          <p className="mt-2 text-ivory/70">Join us at the ceremony to hear it first.</p>
        </Reveal>
      ) : (
        <AnimatePresence mode="wait">
          {stage !== 'shown' ? (
            <motion.div key="box" exit={{ opacity: 0, scale: 0.8 }} className="mx-auto mt-10 flex flex-col items-center">
              <button onClick={reveal} aria-label="Discover the baby's name" className="h-52 w-52">
                <GiftBox open={stage === 'opening'} theme={{ box: '#e2c27a', boxShade: '#b8862e', lid: '#f0d79a', ribbon: '#fffbf2', glow: '#fff6d6' }} className="h-full w-full" />
              </button>
              <button onClick={reveal} className="mt-8 flex items-center gap-2 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-ivory hover:bg-gold-light hover:text-bark">
                <Sparkles size={15} /> Discover The Baby’s Name
              </button>
            </motion.div>
          ) : (
            <motion.div key="name" initial={{ opacity: 0, scale: 0.6, filter: 'blur(16px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.4, ease: EASE }} className="mx-auto mt-10 max-w-3xl">
              <p className="eyebrow text-gold-light">Introducing</p>
              <h3 className="gold-text mt-2 font-script text-[28vw] leading-none sm:text-[11rem]">{r.name}</h3>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
                {r.regional.map((x) => (
                  <div key={x.script}>
                    <p className={`text-4xl text-gold-light ${x.font === 'kannada' ? 'font-kannada' : 'font-deva'}`}>{x.text}</p>
                    <p className="eyebrow mt-1 text-[10px] text-ivory/60">{x.script}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 font-serif text-2xl italic text-ivory/90">{r.meaning}</p>
              <button onClick={() => setStage('closed')} className="mt-6 text-xs uppercase tracking-[0.25em] text-ivory/50 hover:text-gold-light">
                Watch the reveal again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}

export function Gallery() {
  const [index, setIndex] = useState(null);
  const images = event.gallery;
  return (
    <section id="gallery" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="First moments" title="Our Little Gallery" />
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-5 md:grid-cols-4">
        {images.map((m, i) => (
          <button key={m.src} onClick={() => setIndex(i)} className="group text-center" aria-label={`Open photo: ${m.caption}`}>
            <div className={`ornate bg-white p-2.5 ${i % 2 ? 'rounded-[2rem]' : 'rounded-t-full'}`}>
              <ImageReveal from="bottom" delay={(i % 4) * 0.08} className={`aspect-[4/5] overflow-hidden ${i % 2 ? 'rounded-[1.6rem]' : 'rounded-t-full'}`}>
                <Img src={m.src} alt={m.caption} sizes="(min-width: 768px) 25vw, 50vw" widths={[400, 640, 960]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </ImageReveal>
            </div>
            <p className="mt-3 font-script text-2xl">{m.caption}</p>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-bark/95 text-ivory', caption: 'font-script text-4xl text-gold-light', meta: 'text-butter' }} />
    </section>
  );
}

export function Ceremony() {
  const [copied, copy] = useCopyToClipboard();
  const v = event.venue;
  return (
    <section id="ceremony" className="sunrise px-5 py-24 sm:py-32">
      <Heading eyebrow="Ceremony details" title={event.ceremonyName} />
      <Reveal className="ornate mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-[2rem] bg-white md:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col items-center justify-center bg-gradient-to-b from-butter to-peach p-10 text-center">
          <p className="eyebrow">{weekday(event.start, event.timeZone)}</p>
          <p className="font-serif text-8xl leading-none">{dayNum(event.start, event.timeZone)}</p>
          <p className="font-script text-4xl">{monthName(event.start, event.timeZone)}</p>
          <p className="eyebrow mt-5 text-gold">Muhurtham</p>
          <p className="font-serif text-xl">{event.muhurtham}</p>
        </div>
        <div className="p-8 sm:p-10">
          <h3 className="font-serif text-3xl">{v.name}</h3>
          <p className="text-bark/70">{v.area}</p>
          <p className="mt-4 flex gap-2">
            <MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> {v.address}
          </p>
          <p className="mt-4 bg-butter/60 p-3 text-sm">{event.note}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Btn solid href={googleMapsDirections(v)} icon={Navigation}>
              Google Maps
            </Btn>
            <Btn href={appleMapsDirections(v)} icon={MapPin}>
              Apple Maps
            </Btn>
            <Btn onClick={() => downloadICS(ics(), 'namakaranam.ics')} icon={CalendarPlus}>
              Add to calendar
            </Btn>
            <Btn onClick={() => copy(fullAddress(v))} icon={copied ? Check : Copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </Btn>
          </div>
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
        <p className="font-script text-5xl text-gold">Until the auspicious moment</p>
      </Reveal>
      {t.done ? (
        <p className="mt-8 font-serif text-4xl">The ceremony is today!</p>
      ) : (
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-4">
          {[
            [t.days, 'Days'],
            [t.hours, 'Hours'],
            [t.minutes, 'Minutes'],
            [t.seconds, 'Seconds'],
          ].map(([v, l]) => (
            <div key={l} className="ornate rounded-full bg-white py-8">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p key={v} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="font-serif text-5xl tabular-nums text-gold">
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
    <section id="blessings" className="relative overflow-hidden bg-gradient-to-b from-butter to-peach px-5 py-28 text-center">
      <Marigolds className="absolute inset-x-0 top-0 h-12 w-full" />
      <Reveal className="relative mx-auto max-w-3xl">
        <p className="font-serif text-3xl leading-relaxed sm:text-5xl">{event.blessing}</p>
        <p className="mx-auto mt-6 max-w-xl text-lg italic text-bark/80">{event.blessingText}</p>
      </Reveal>
    </section>
  );
}

export function Final() {
  return (
    <>
      <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
        <Img src={event.finalPhoto} alt="Our baby" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bark/90 via-bark/30 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-ivory">
          <Reveal>
            <h2 className="font-serif text-4xl sm:text-6xl">{event.closing}</h2>
            <p className="mt-4 font-script text-5xl text-gold-light">{event.parents.full}</p>
            <p className="eyebrow mt-3 text-butter">{longDate(event.start, event.timeZone)}</p>
          </Reveal>
        </div>
      </section>
      <footer className="bg-ivory px-6 py-8 text-center text-xs uppercase tracking-[0.2em] text-bark/60">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-gold">
          <ArrowLeft size={13} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}
