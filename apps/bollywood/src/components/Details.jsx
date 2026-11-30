import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, Mail, MapPin, MessageCircle, Minus, Navigation, Plus, Ticket } from 'lucide-react';
import {
  EASE,
  Img,
  Reveal,
  appleMapsDirections,
  dashboardUrl,
  dotDate,
  downloadICS,
  fullAddress,
  googleMapsDirections,
  googleMapsEmbed,
  longDate,
  mailtoUrl,
  rsvpMessage,
  timeRange,
  useCopyToClipboard,
  useCountdown,
  weekday,
  whatsappUrl,
} from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Btn, Heading, toEvent } from './Sections.jsx';

export function Showtimes() {
  const { showtimes, timeZone } = wedding;
  return (
    <section id="showtimes" className="bg-teal px-5 py-24 sm:py-32">
      <Heading kicker="Book your weekend" title="Showtimes" hindi="शो का समय" light />
      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
        {showtimes.map((s, i) => (
          <motion.article
            key={s.id}
            initial={{ opacity: 0, x: i % 2 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="flex overflow-hidden bg-paper shadow-[8px_8px_0_#1a1412]"
          >
            <div className="relative w-28 shrink-0 sm:w-36">
              <Img src={s.photo} alt={s.name} sizes="150px" widths={[300]} className="h-full w-full object-cover" />
              {s.isMain && <span className="absolute left-0 top-3 bg-chilli px-2 py-0.5 font-condensed tracking-[0.15em] text-paper">Premiere</span>}
            </div>
            <div className="relative flex-1 border-l-2 border-dashed border-ink/40 p-5">
              <span className="absolute -left-[11px] -top-[11px] h-5 w-5 rounded-full bg-teal" />
              <span className="absolute -bottom-[11px] -left-[11px] h-5 w-5 rounded-full bg-teal" />
              <p className="font-condensed tracking-[0.25em] text-chilli">{s.genre}</p>
              <h3 className="font-display text-3xl">{s.name}</h3>
              <div className="mt-3 grid grid-cols-3 gap-2 border-y border-ink/20 py-2 text-center">
                <div>
                  <p className="font-condensed text-xs tracking-[0.2em] text-ink/60">Date</p>
                  <p className="font-condensed text-xl">{dotDate(s.start, timeZone, '.')}</p>
                </div>
                <div>
                  <p className="font-condensed text-xs tracking-[0.2em] text-ink/60">Day</p>
                  <p className="font-condensed text-xl">{weekday(s.start, timeZone).slice(0, 3)}</p>
                </div>
                <div>
                  <p className="font-condensed text-xs tracking-[0.2em] text-ink/60">Screen</p>
                  <p className="truncate font-condensed text-xl">{s.venue.area.replace('The ', '')}</p>
                </div>
              </div>
              <p className="mt-2 text-sm">{timeRange(s.start, s.end, timeZone)} · Dress: {s.dress}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Btn href={googleMapsDirections(s.venue)} icon={Navigation} variant="red">
                  Directions
                </Btn>
                <Btn onClick={() => downloadICS(toEvent(s), `${s.id}-simran-raj.ics`)} icon={CalendarPlus} variant="outline">
                  Calendar
                </Btn>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Flip({ v, label }) {
  const s = String(v).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-1">
        {[...s].map((d, i) => (
          <div key={i} className="relative grid h-20 w-14 place-items-center overflow-hidden rounded bg-ink font-condensed text-6xl text-mustard shadow-inner sm:h-28 sm:w-20 sm:text-8xl">
            <span className="absolute inset-x-0 top-1/2 h-px bg-paper/10" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={d} initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} exit={{ rotateX: 90, opacity: 0 }} transition={{ duration: 0.35 }}>
                {d}
              </motion.span>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <span className="mt-2 font-condensed text-xl tracking-[0.3em] text-paper">{label}</span>
    </div>
  );
}

export function Countdown() {
  const t = useCountdown(mainEvent.start);
  return (
    <section className="bg-chilli px-5 py-20">
      <div className="relative mx-auto max-w-4xl rounded-xl bg-[#7c1912] p-8 text-center sm:p-12">
        <div className="marquee-bulbs pointer-events-none absolute inset-0 rounded-xl [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] p-3" />
        <p className="font-condensed text-2xl tracking-[0.4em] text-mustard">The premiere begins in</p>
        {t.done ? (
          <p className="poster-type mt-6 font-display text-6xl">Now Showing!</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Flip v={t.days} label="Days" />
            <Flip v={t.hours} label="Hours" />
            <Flip v={t.minutes} label="Mins" />
            <Flip v={t.seconds} label="Secs" />
          </div>
        )}
      </div>
    </section>
  );
}

export function Venue() {
  const { venue, showtimes } = wedding;
  const [copied, copy] = useCopyToClipboard();
  return (
    <section id="venue" className="bg-paper px-5 py-24 sm:py-32">
      <Heading kicker="The theatre" title="Venue" hindi="स्थान" />
      <div className="mx-auto mt-14 grid max-w-6xl gap-8 lg:grid-cols-2">
        <Reveal className="border-[8px] border-ink shadow-[10px_10px_0_#b3261e]">
          <Img src={venue.photo} alt={venue.name} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-video w-full object-cover" />
          <iframe title={`Map of ${venue.name}`} src={googleMapsEmbed(venue, 15)} className="h-60 w-full [filter:sepia(.4)_saturate(1.2)]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-center">
          <h3 className="poster-type-dark font-display text-4xl sm:text-5xl">{venue.name}</h3>
          <p className="mt-4 flex gap-2 text-lg">
            <MapPin size={20} className="mt-1 shrink-0 text-chilli" /> {venue.address}
          </p>
          <p className="mt-4 border-l-4 border-mustard pl-4 text-ink/80">{venue.note}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href={googleMapsDirections(venue)} icon={Navigation}>
              Google Maps
            </Btn>
            <Btn href={appleMapsDirections(venue)} icon={MapPin} variant="outline">
              Apple Maps
            </Btn>
            <Btn onClick={() => copy(fullAddress(venue))} icon={copied ? Check : Copy} variant="outline" aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </Btn>
            <Btn onClick={() => downloadICS(showtimes.map(toEvent), 'simran-raj-all-shows.ics')} icon={CalendarPlus} variant="mustard">
              All shows (.ics)
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** RSVP styled as a cinema ticket; sends via WhatsApp or email. */
export function Rsvp() {
  const { rsvp, showtimes, bride, groom } = wedding;
  const [name, setName] = useState('');
  const [attending, setAttending] = useState(true);
  const [seats, setSeats] = useState(2);
  const [shows, setShows] = useState(showtimes.map((s) => s.name));
  const [error, setError] = useState('');
  const msg = () => rsvpMessage({ couple: `${bride.first} & ${groom.first}`, name: name.trim(), guests: seats, attending, events: shows });
  const ok = () => {
    if (!name.trim()) {
      setError('Hero, we need your name for the ticket!');
      return false;
    }
    setError('');
    return true;
  };

  return (
    <section id="rsvp" className="bg-ink px-5 py-24 sm:py-32">
      <Heading kicker={`Book by ${rsvp.deadline}`} title="Book Your Seats" hindi="टिकट बुक करें" light />
      <Reveal className="mx-auto mt-14 max-w-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (ok()) window.open(whatsappUrl(rsvp.whatsapp, msg()), '_blank', 'noopener');
          }}
          className="relative grid overflow-hidden bg-mustard sm:grid-cols-[1fr_9rem]"
        >
          <div className="space-y-5 p-6 sm:p-8">
            <p className="flex items-center gap-2 font-condensed text-2xl tracking-[0.2em]">
              <Ticket /> Admit {attending ? seats : 0}
            </p>
            <label className="block">
              <span className="font-condensed tracking-[0.2em]">Name on ticket</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2.5 outline-none focus:bg-white" />
              {error && <span className="mt-1 block text-sm font-semibold text-chilli">{error}</span>}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" onClick={() => setAttending(v)} className={`border-2 border-ink py-2.5 font-condensed text-lg tracking-[0.15em] ${attending === v ? 'bg-ink text-mustard' : 'bg-paper'}`}>
                  {v ? 'Count me in!' : 'Can’t make it'}
                </button>
              ))}
            </div>
            {attending && (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-condensed tracking-[0.2em]">Seats</span>
                  <div className="flex items-center gap-3">
                    <button type="button" aria-label="Fewer seats" onClick={() => setSeats((s) => Math.max(1, s - 1))} className="grid h-9 w-9 place-items-center border-2 border-ink">
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center font-display text-2xl">{seats}</span>
                    <button type="button" aria-label="More seats" onClick={() => setSeats((s) => Math.min(10, s + 1))} className="grid h-9 w-9 place-items-center border-2 border-ink">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {showtimes.map((s) => {
                    const on = shows.includes(s.name);
                    return (
                      <button key={s.id} type="button" aria-pressed={on} onClick={() => setShows((x) => (on ? x.filter((n) => n !== s.name) : [...x, s.name]))} className={`border-2 border-ink px-3 py-1 font-condensed tracking-[0.12em] ${on ? 'bg-chilli text-paper' : 'bg-paper/60'}`}>
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              <Btn type="submit" icon={MessageCircle} variant="red">
                Book via WhatsApp
              </Btn>
              <Btn icon={Mail} variant="outline" onClick={() => ok() && (window.location.href = mailtoUrl(rsvp.email, `RSVP — ${bride.first} & ${groom.first}`, msg()))}>
                Email
              </Btn>
            </div>
          </div>
          <div className="relative hidden flex-col items-center justify-center border-l-4 border-dotted border-ink/60 bg-chilli p-4 text-center text-paper sm:flex">
            <p className="font-condensed text-lg tracking-[0.25em]">Screen</p>
            <p className="font-display text-2xl">{mainEvent.venue.area.replace('The ', '')}</p>
            <p className="mt-3 font-condensed text-lg tracking-[0.25em]">Show</p>
            <p className="font-display text-2xl">{dotDate(mainEvent.start, wedding.timeZone, '.')}</p>
          </div>
        </form>
      </Reveal>
    </section>
  );
}

export function Finale() {
  const { finale, bride, groom, hashtag, production, timeZone } = wedding;
  return (
    <>
      <section className="grain relative h-[90svh] min-h-[560px] overflow-hidden bg-ink">
        <Img src={finale.photo} alt="The finale" className="absolute inset-0 h-full w-full object-cover opacity-70 [filter:sepia(.3)_saturate(1.3)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <Reveal>
            <p className="font-condensed text-2xl tracking-[0.4em] text-mustard">The End?</p>
            <h2 className="poster-type mt-4 font-display text-5xl sm:text-7xl">{finale.line}</h2>
            <p className="mx-auto mt-6 max-w-md text-lg text-paper/85">{finale.message}</p>
            <p className="mt-8 font-display text-3xl text-paper">
              {bride.first} <span className="text-pink">❤</span> {groom.first}
            </p>
            <p className="font-condensed text-xl tracking-[0.3em] text-mustard">{longDate(mainEvent.start, timeZone)}</p>
          </Reveal>
        </div>
      </section>
      <footer className="bg-ink px-6 pb-10 text-center text-paper">
        <div className="sprockets mb-10" />
        <p className="font-display text-3xl text-mustard">{hashtag}</p>
        <p className="mt-2 font-condensed tracking-[0.3em] text-paper/60">A {production} release</p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-3 border-t border-paper/15 pt-6 text-xs uppercase tracking-[0.2em] text-paper/50 sm:flex-row">
          <a href={dashboardUrl()} className="flex items-center gap-2 hover:text-mustard">
            <ArrowLeft size={13} /> The Invitation Atelier
          </a>
          <span>Placeholder photographs via Unsplash</span>
        </div>
      </footer>
    </>
  );
}
