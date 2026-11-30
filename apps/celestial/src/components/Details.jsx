import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, MapPin, Navigation } from 'lucide-react';
import {
  EASE,
  Img,
  Reveal,
  appleMapsDirections,
  dashboardUrl,
  downloadICS,
  fullAddress,
  googleMapsDirections,
  googleMapsEmbed,
  longDate,
  timeRange,
  useCopyToClipboard,
  useCountdown,
} from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Moon, Sparkle } from './Sky.jsx';
import { Btn, Heading, toEvent } from './Sections.jsx';

export function Events() {
  const { events, timeZone } = wedding;
  return (
    <section id="events" className="px-5 py-28 sm:py-36">
      <Heading eyebrow="The night sky programme" title="Celebrations" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
        {events.map((e, i) => (
          <motion.article
            key={e.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
            className={`glass group flex flex-col overflow-hidden rounded-3xl transition-shadow duration-700 hover:shadow-[0_0_60px_-10px_rgba(232,201,135,.35)] ${e.isMain ? 'ring-1 ring-gold/50' : ''}`}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img src={e.photo} alt={e.name} sizes="(min-width: 768px) 33vw, 100vw" widths={[480, 768, 1080]} className="h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
              <Moon phase={e.phase} className="absolute right-4 top-4 h-12 w-12 drop-shadow-[0_0_14px_rgba(232,201,135,.6)]" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="eyebrow text-gold">{longDate(e.start, timeZone)}</p>
              <h3 className="mt-3 font-display text-2xl text-ivory">{e.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver/80">{e.text}</p>
              <p className="mt-4 text-sm text-mist">
                {timeRange(e.start, e.end, timeZone)} · {e.venue.area}
              </p>
              <p className="text-sm text-mist">Dress: {e.dress}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <Btn href={googleMapsDirections(e.venue)} icon={Navigation} gold={e.isMain}>
                  Directions
                </Btn>
                <Btn onClick={() => downloadICS(toEvent(e), `${e.id}-tara-vivaan.ics`)} icon={CalendarPlus}>
                  Save
                </Btn>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Unit({ v, label }) {
  const s = String(v).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[1.1em] overflow-hidden font-thin text-6xl text-ivory sm:text-8xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={s} className="glow block tabular-nums" initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {s}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="eyebrow mt-3 text-gold">{label}</span>
    </div>
  );
}

export function Countdown() {
  const t = useCountdown(mainEvent.start);
  return (
    <section className="px-5 py-28 text-center sm:py-36">
      <Reveal>
        <p className="eyebrow text-mist">Until the stars align</p>
      </Reveal>
      {t.done ? (
        <p className="glow mt-10 font-thin text-6xl text-ivory">Tonight is the night ✦</p>
      ) : (
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 items-center gap-y-12 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          <Unit v={t.days} label="Days" />
          <Sparkle className="mx-auto hidden h-4 w-4 text-gold/60 sm:block" />
          <Unit v={t.hours} label="Hours" />
          <Sparkle className="mx-auto hidden h-4 w-4 text-gold/60 sm:block" />
          <Unit v={t.minutes} label="Minutes" />
          <Sparkle className="mx-auto hidden h-4 w-4 text-gold/60 sm:block" />
          <Unit v={t.seconds} label="Seconds" />
        </div>
      )}
    </section>
  );
}

export function Venue() {
  const { venue, events } = wedding;
  const [copied, copy] = useCopyToClipboard();
  return (
    <section id="venue" className="px-5 py-28 sm:py-36">
      <Heading eyebrow="Beneath the Himalayan sky" title="The Venue" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-2">
        <Reveal className="glass overflow-hidden rounded-3xl">
          <iframe
            title={`Map of ${venue.name}`}
            src={googleMapsEmbed(venue, 12)}
            className="h-80 w-full [filter:invert(.92)_hue-rotate(185deg)_saturate(.6)_brightness(.9)] lg:h-full lg:min-h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
        <Reveal delay={0.1} className="glass flex flex-col justify-center rounded-3xl p-8 sm:p-10">
          <div className="mb-6 h-40 overflow-hidden rounded-2xl">
            <Img src={venue.photo} alt={venue.name} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
          </div>
          <h3 className="font-display text-3xl text-ivory sm:text-4xl">{venue.name}</h3>
          <p className="mt-3 flex gap-2 text-silver/85">
            <MapPin size={17} className="mt-0.5 shrink-0 text-gold" /> {venue.address}
          </p>
          <p className="mt-4 leading-relaxed text-silver/75">{venue.description}</p>
          <p className="mt-3 text-sm text-mist">{venue.travel}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn gold href={googleMapsDirections(venue)} icon={Navigation}>
              Google Maps
            </Btn>
            <Btn href={appleMapsDirections(venue)} icon={MapPin}>
              Apple Maps
            </Btn>
            <Btn onClick={() => copy(fullAddress(venue))} icon={copied ? Check : Copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </Btn>
            <Btn onClick={() => downloadICS(events.map(toEvent), 'tara-vivaan-all-events.ics')} icon={CalendarPlus}>
              All events
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Finale() {
  const { finale, bride, groom, hashtag, timeZone } = wedding;
  return (
    <>
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <Img src={finale.photo} alt={`${bride.first} and ${groom.first}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-night/30" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-24 text-center">
          <Reveal>
            <p className="eyebrow text-gold">Forever starts tonight</p>
            <p className="mx-auto mt-6 max-w-xl font-display text-2xl leading-relaxed text-ivory sm:text-3xl">{finale.message}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="glow mt-10 font-thin text-6xl text-ivory sm:text-8xl">
              {bride.first} <span className="text-gold">&amp;</span> {groom.first}
            </h2>
            <p className="mt-4 font-display tracking-[0.3em] text-silver">{longDate(mainEvent.start, timeZone)}</p>
          </Reveal>
        </div>
      </section>
      <footer className="px-6 py-12 text-center">
        <p className="font-display text-2xl text-gold">{hashtag}</p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-3 border-t border-silver/15 pt-6 text-[10px] uppercase tracking-[0.25em] text-mist sm:flex-row">
          <a href={dashboardUrl()} className="flex items-center gap-2 hover:text-gold">
            <ArrowLeft size={13} /> The Invitation Atelier
          </a>
          <span>Placeholder photographs via Unsplash</span>
        </div>
      </footer>
    </>
  );
}
