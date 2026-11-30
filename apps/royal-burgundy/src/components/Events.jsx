import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import { Img, downloadICS, fullAddress, googleMapsDirections, longDate, timeRange } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Filigree } from './Ornaments.jsx';
import { Action, Heading, ease } from './ui.jsx';

export const toCalendarEvent = (e) => ({
  title: `${e.name} · ${wedding.bride.first} & ${wedding.groom.first}`,
  start: e.start,
  end: e.end,
  description: `${e.text} Dress code: ${e.dress}.`,
  location: `${e.venue.hall}, ${fullAddress(e.venue)}`,
});

function EventCard({ e, i }) {
  const { timeZone } = wedding;
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease, delay: (i % 2) * 0.15 }}
      className="group relative flex flex-col bg-wine-900 text-ivory shadow-[0_40px_80px_-40px_rgba(34,5,12,.9)] transition-transform duration-700 hover:-translate-y-2"
    >
      <div className="pointer-events-none absolute inset-2 z-10 border border-gold/30 transition-colors duration-700 group-hover:border-gold/70" />
      <Filigree className="pointer-events-none absolute left-3 top-3 z-10 w-10 text-gold" />
      <Filigree className="pointer-events-none absolute right-3 top-3 z-10 w-10 -scale-x-100 text-gold" />

      <div className="relative aspect-[16/11] overflow-hidden">
        <Img
          src={e.photo}
          alt={e.name}
          sizes="(min-width: 768px) 50vw, 100vw"
          widths={[480, 768, 1080, 1440]}
          className="h-full w-full object-cover transition-transform duration-[1800ms] ease-[var(--ease-royal)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-900 via-wine-900/20 to-transparent" />
        {e.isMain && (
          <span className="absolute right-6 top-6 z-20 flex items-center gap-1.5 bg-gold px-3 py-1.5 font-display text-[9px] uppercase tracking-[0.25em] text-wine-950">
            <Sparkles size={11} /> The main event
          </span>
        )}
        <div className="absolute bottom-0 left-0 px-7 pb-2 sm:px-9">
          <p className="font-deva text-2xl text-gold-light">{e.native}</p>
          <h3 className="font-display text-4xl tracking-wide sm:text-5xl">{e.name}</h3>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col px-7 pb-9 pt-5 sm:px-9">
        <p className="font-serif text-lg italic leading-relaxed text-cream/75">{e.text}</p>
        <dl className="mt-6 space-y-3 border-t border-gold/20 pt-6 text-sm">
          <div className="flex gap-3">
            <Clock size={16} strokeWidth={1.3} className="mt-0.5 shrink-0 text-gold" />
            <div>
              <dt className="sr-only">Date and time</dt>
              <dd className="font-display tracking-wider text-ivory">{longDate(e.start, timeZone)}</dd>
              <dd className="text-cream/70">{timeRange(e.start, e.end, timeZone)}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin size={16} strokeWidth={1.3} className="mt-0.5 shrink-0 text-gold" />
            <div>
              <dt className="sr-only">Venue</dt>
              <dd className="font-display tracking-wider text-ivory">{e.venue.hall}</dd>
              <dd className="text-cream/70">{e.venue.name}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <Sparkles size={16} strokeWidth={1.3} className="mt-0.5 shrink-0 text-gold" />
            <div>
              <dt className="sr-only">Dress code</dt>
              <dd className="text-cream/70">{e.dress}</dd>
            </div>
          </div>
        </dl>
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <Action href={googleMapsDirections(e.venue)} icon={Navigation} variant="gold">
            Directions
          </Action>
          <Action onClick={() => downloadICS(toCalendarEvent(e), `${e.id}-meera-rajveer.ics`)} icon={CalendarPlus} variant="outline">
            Save the date
          </Action>
        </div>
      </div>
    </motion.article>
  );
}

export default function Events() {
  return (
    <section id="events" className="parchment relative px-5 py-24 sm:px-8 sm:py-32">
      <Heading eyebrow="Four days of celebration" title="Wedding Events" light={false} />
      <div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:mt-20 md:grid-cols-2 lg:gap-10">
        {wedding.events.map((e, i) => (
          <EventCard key={e.id} e={e} i={i} />
        ))}
      </div>
    </section>
  );
}
