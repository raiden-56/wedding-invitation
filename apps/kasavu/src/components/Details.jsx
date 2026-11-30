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
import { BananaLeaf, Bell, Lotus } from './Kerala.jsx';
import { Btn, Heading, toEvent } from './Sections.jsx';

export function Ceremonies() {
  const { ceremonies, timeZone } = wedding;
  return (
    <section id="ceremonies" className="bg-mundu px-5 py-24 sm:py-32">
      <Heading malayalam="ചടങ്ങുകൾ" eyebrow="Order of the day" title="Ceremonies" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-3">
        {ceremonies.map((c, i) => (
          <motion.article
            key={c.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
            className="group relative flex flex-col bg-kasavu shadow-[0_25px_60px_-35px_rgba(74,53,32,.7)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img src={c.photo} alt={c.name} sizes="(min-width: 768px) 33vw, 100vw" widths={[480, 768, 1080]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="kasavu-band absolute inset-x-0 bottom-0 bg-kasavu/80" />
            </div>
            <div className="flex flex-1 flex-col p-6 text-center">
              <p className="font-mal text-xl text-kumkum">{c.malayalam}</p>
              <h3 className="mt-1 font-display text-3xl text-teak">{c.name}</h3>
              <p className="mt-3 text-teak/75">{c.text}</p>
              <p className="mt-4 font-display text-lg">{longDate(c.start, timeZone)}</p>
              <p className="text-teak/70">{timeRange(c.start, c.end, timeZone)}</p>
              <p className="mt-2 text-sm text-leaf">
                {c.venue.area} · {c.venue.name}
              </p>
              <div className="mt-auto flex flex-wrap justify-center gap-2 pt-6">
                <Btn solid={c.isMain} href={googleMapsDirections(c.venue)} icon={Navigation}>
                  Directions
                </Btn>
                <Btn onClick={() => downloadICS(toEvent(c), `${c.id}-lakshmi-arjun.ics`)} icon={CalendarPlus}>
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

/** The wedding sadya laid out on a banana leaf. */
export function Sadya() {
  return (
    <section id="sadya" className="overflow-hidden px-5 py-24 sm:py-32">
      <Heading malayalam="വിവാഹ സദ്യ" eyebrow="The wedding feast" title="On a Banana Leaf" />
      <Reveal className="relative mx-auto mt-14 max-w-5xl">
        <BananaLeaf className="absolute inset-0 h-full w-full drop-shadow-xl" />
        <ul className="relative flex flex-wrap justify-center gap-2 px-10 py-16 sm:gap-3 sm:px-20 sm:py-20">
          {wedding.sadya.map((d, i) => (
            <motion.li
              key={d}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.5 }}
              className="rounded-full bg-kasavu/95 px-4 py-1.5 text-sm text-teak shadow"
            >
              {d}
            </motion.li>
          ))}
        </ul>
      </Reveal>
      <p className="mt-8 text-center text-teak/70">Served from 11:30 AM after the muhurtham. Vegetarian, as tradition holds.</p>
    </section>
  );
}

function Unit({ v, label }) {
  const s = String(v).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <Bell className="h-10 text-zari" />
      <div className="relative -mt-1 grid h-24 w-24 place-items-center overflow-hidden rounded-full border-2 border-zari bg-kasavu sm:h-28 sm:w-28">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={s} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="font-display text-4xl tabular-nums text-leaf">
            {s}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="eyebrow mt-3 text-kasavu">{label}</span>
    </div>
  );
}

export function Countdown() {
  const t = useCountdown(mainEvent.start);
  return (
    <section className="relative bg-teak px-5 py-24 text-center">
      <div className="kasavu-band absolute inset-x-0 top-3" />
      <div className="kasavu-band absolute inset-x-0 bottom-3" />
      <p className="font-mal text-2xl text-zari-light">മുഹൂർത്തത്തിലേക്ക്</p>
      <p className="mt-2 font-display text-3xl text-kasavu">Until the Muhurtham</p>
      {t.done ? (
        <p className="mt-10 font-display text-4xl text-zari-light">Today is the auspicious day</p>
      ) : (
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
          <Unit v={t.days} label="Days" />
          <Unit v={t.hours} label="Hours" />
          <Unit v={t.minutes} label="Minutes" />
          <Unit v={t.seconds} label="Seconds" />
        </div>
      )}
    </section>
  );
}

export function Venue() {
  const { venue, ceremonies } = wedding;
  const [copied, copy] = useCopyToClipboard();
  return (
    <section id="venue" className="px-5 py-24 sm:py-32">
      <Heading malayalam="സ്ഥലം" eyebrow="The temple town" title="Venue" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-10 lg:grid-cols-2">
        <Reveal className="relative">
          <Img src={venue.photo} alt={venue.name} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
          <iframe title={`Map of ${venue.name}`} src={googleMapsEmbed(venue, 15)} className="h-64 w-full [filter:sepia(.3)]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="kasavu-band absolute inset-x-0 -bottom-1" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-center">
          <h3 className="font-display text-4xl text-teak">{venue.name}</h3>
          <p className="mt-3 flex gap-2 text-teak/80">
            <MapPin size={18} className="mt-1 shrink-0 text-kumkum" /> {venue.address}
          </p>
          <p className="mt-5 border-l-2 border-zari pl-4 leading-relaxed text-teak/80">{venue.note}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn solid href={googleMapsDirections(venue)} icon={Navigation}>
              Google Maps
            </Btn>
            <Btn href={appleMapsDirections(venue)} icon={MapPin}>
              Apple Maps
            </Btn>
            <Btn onClick={() => copy(fullAddress(venue))} icon={copied ? Check : Copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </Btn>
            <Btn onClick={() => downloadICS(ceremonies.map(toEvent), 'lakshmi-arjun-all-ceremonies.ics')} icon={CalendarPlus}>
              All ceremonies
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Finale() {
  const { finale, bride, groom, hashtag, timeZone, malayalamInvite } = wedding;
  return (
    <>
      <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
        <Img src={finale.photo} alt={`${bride.first} and ${groom.first}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-teak via-teak/40 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-kasavu">
          <Reveal>
            <p className="font-mal text-2xl text-zari-light">{malayalamInvite}</p>
            <p className="mx-auto mt-4 max-w-lg text-lg text-kasavu/85">{finale.message}</p>
            <Lotus className="mx-auto mt-6 h-8 text-zari-light" />
            <h2 className="mt-4 font-display text-5xl sm:text-7xl">
              {bride.first} <span className="text-zari-light">&amp;</span> {groom.first}
            </h2>
            <p className="eyebrow mt-3 text-zari-light">{longDate(mainEvent.start, timeZone)}</p>
          </Reveal>
        </div>
        <div className="kasavu-band absolute inset-x-0 bottom-2" />
      </section>
      <footer className="bg-kasavu px-6 py-12 text-center">
        <p className="font-display text-2xl text-leaf">{hashtag}</p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-3 border-t border-zari/30 pt-6 text-xs uppercase tracking-[0.2em] text-teak/60 sm:flex-row">
          <a href={dashboardUrl()} className="flex items-center gap-2 hover:text-leaf">
            <ArrowLeft size={13} /> The Invitation Atelier
          </a>
          <span>Placeholder photographs via Unsplash</span>
        </div>
      </footer>
    </>
  );
}
