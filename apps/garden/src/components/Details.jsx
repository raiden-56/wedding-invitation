import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, Heart, Mail, MapPin, MessageCircle, Minus, Navigation, Plus, Shirt } from 'lucide-react';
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
  mailtoUrl,
  rsvpMessage,
  timeRange,
  useCopyToClipboard,
  useCountdown,
  whatsappUrl,
} from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Blossom, Sprig, Wreath } from './Botanicals.jsx';
import { toEvent } from './Sections.jsx';
import { Btn, Heading } from './ui.jsx';

export function Events() {
  const { events, timeZone } = wedding;
  return (
    <section id="events" className="bg-linen px-5 py-24 sm:py-32">
      <Heading eyebrow="The itinerary" title="Wedding" script="Events" />
      <div className="relative mx-auto mt-16 max-w-5xl">
        <div className="absolute bottom-0 left-6 top-0 w-px bg-sage/40 md:left-1/2" />
        <div className="space-y-14">
          {events.map((e, i) => (
            <motion.article
              key={e.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, ease: EASE }}
              className={`relative grid gap-6 pl-16 md:grid-cols-2 md:gap-14 md:pl-0 ${i % 2 ? '' : ''}`}
            >
              <span className="absolute left-6 top-6 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-cream text-rose shadow md:left-1/2">
                <Blossom className="h-7 w-7" />
              </span>
              <div className={`overflow-hidden rounded-[2rem] ${i % 2 ? 'md:order-2' : ''}`}>
                <Img src={e.photo} alt={e.name} sizes="(min-width: 768px) 45vw, 90vw" widths={[480, 768, 1080]} className="aspect-[4/3] h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
              </div>
              <div className={`flex flex-col justify-center ${i % 2 ? 'md:order-1 md:items-end md:text-right' : ''}`}>
                <p className="font-script text-3xl text-rose">{longDate(e.start, timeZone)}</p>
                <h3 className="mt-1 font-display text-4xl text-sage-deep">{e.name}</h3>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-moss/75">{e.text}</p>
                <dl className="mt-5 space-y-2 text-sm text-moss">
                  <div className={`flex items-center gap-2 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
                    <MapPin size={15} className="text-sage" /> {timeRange(e.start, e.end, timeZone)} · {e.venue.area}
                  </div>
                  <div className={`flex items-center gap-2 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
                    <Shirt size={15} className="text-sage" /> {e.dress}
                    <span className="flex gap-1">
                      {e.swatches.map((c) => (
                        <span key={c} className="h-4 w-4 rounded-full ring-1 ring-moss/15" style={{ background: c }} title={c} />
                      ))}
                    </span>
                  </div>
                </dl>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Btn href={googleMapsDirections(e.venue)} icon={Navigation} variant="soft">
                    Directions
                  </Btn>
                  <Btn onClick={() => downloadICS(toEvent(e), `${e.id}-ananya-rohan.ics`)} icon={CalendarPlus} variant="outline">
                    Calendar
                  </Btn>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Unit({ v, label }) {
  const s = String(v).padStart(2, '0');
  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-24 w-24 place-items-center rounded-full bg-cream shadow-[inset_0_0_0_1px_rgba(63,82,67,.2)] sm:h-32 sm:w-32">
        <span className="absolute inset-2 rounded-full border border-dashed border-sage/50" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={s} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.4 }} className="font-display text-4xl tabular-nums text-sage-deep sm:text-5xl">
            {s}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="eyebrow mt-3 text-cream/80">{label}</span>
    </div>
  );
}

export function Countdown() {
  const t = useCountdown(mainEvent.start);
  return (
    <section className="relative overflow-hidden bg-sage-deep px-5 py-24 text-center sm:py-28">
      <Wreath className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-15" />
      <div className="relative">
        <p className="font-script text-4xl text-blush sm:text-5xl">Counting the days until</p>
        <p className="mt-2 font-display text-3xl text-cream sm:text-4xl">the Pheras</p>
        {t.done ? (
          <p className="mt-12 font-script text-5xl text-cream">Today we bloom!</p>
        ) : (
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-4">
            <Unit v={t.days} label="Days" />
            <Unit v={t.hours} label="Hours" />
            <Unit v={t.minutes} label="Minutes" />
            <Unit v={t.seconds} label="Seconds" />
          </div>
        )}
      </div>
    </section>
  );
}

export function Venue() {
  const { venue, events } = wedding;
  const [copied, copy] = useCopyToClipboard();
  return (
    <section id="venue" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="Where to find us" title="The" script="Venue" />
      <div className="mx-auto mt-16 grid max-w-6xl gap-10 lg:grid-cols-2">
        <Reveal className="overflow-hidden rounded-[2rem] shadow-lg">
          <Img src={venue.photo} alt={venue.name} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full object-cover" />
          <iframe title={`Map of ${venue.name}`} src={googleMapsEmbed(venue, 13)} className="h-64 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-center">
          <h3 className="font-display text-4xl text-sage-deep sm:text-5xl">{venue.name}</h3>
          <p className="mt-3 flex gap-2 text-moss/80">
            <MapPin size={18} className="mt-0.5 shrink-0 text-rose" /> {venue.address}
          </p>
          <p className="mt-5 text-lg leading-relaxed text-moss/80">{venue.description}</p>
          <p className="mt-4 rounded-2xl bg-sage-light/40 p-4 text-sm text-sage-deep">{venue.travel}</p>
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
            <Btn onClick={() => downloadICS(events.map(toEvent), 'ananya-rohan-all-events.ics')} icon={CalendarPlus} variant="blush">
              All events (.ics)
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Rsvp() {
  const { rsvp, events, bride, groom } = wedding;
  const [name, setName] = useState('');
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(2);
  const [chosen, setChosen] = useState(events.map((e) => e.name));
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const message = () =>
    rsvpMessage({ couple: `${bride.first} & ${groom.first}`, name: name.trim(), guests, attending, events: chosen, note: note.trim() });
  const validate = () => {
    if (!name.trim()) {
      setError('Please add your name so we know who is coming.');
      return false;
    }
    setError('');
    return true;
  };
  const toggle = (n) => setChosen((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n]));

  return (
    <section id="rsvp" className="wash bg-linen px-5 py-24 sm:py-32">
      <Heading eyebrow={`Kindly reply by ${rsvp.deadline}`} title="Will you" script="join us?" />
      <Reveal className="relative mx-auto mt-14 max-w-xl rounded-[2rem] bg-cream p-6 shadow-[0_30px_60px_-30px_rgba(63,82,67,.4)] sm:p-10">
        <Sprig className="absolute -right-8 -top-12 h-36 rotate-[200deg] text-sage" />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (validate()) window.open(whatsappUrl(rsvp.whatsapp, message()), '_blank', 'noopener');
          }}
          className="space-y-6"
        >
          <label className="block">
            <span className="eyebrow text-sage">Your name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Priya Sharma"
              className="mt-2 w-full rounded-xl border border-sage/30 bg-white px-4 py-3 outline-none transition focus:border-sage-deep focus:ring-2 focus:ring-sage-light"
            />
            {error && <span className="mt-2 block text-sm text-rose">{error}</span>}
          </label>

          <div>
            <span className="eyebrow text-sage">Will you attend?</span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  onClick={() => setAttending(v)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${attending === v ? 'bg-sage-deep text-cream' : 'bg-sage-light/40 text-sage-deep hover:bg-sage-light'}`}
                >
                  {v ? 'Joyfully accept' : 'Regretfully decline'}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {attending && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="space-y-6 overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-sage">Number of guests</span>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests" className="grid h-9 w-9 place-items-center rounded-full border border-sage/40 text-sage-deep">
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center font-display text-2xl">{guests}</span>
                    <button type="button" onClick={() => setGuests((g) => Math.min(10, g + 1))} aria-label="More guests" className="grid h-9 w-9 place-items-center rounded-full border border-sage/40 text-sage-deep">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div>
                  <span className="eyebrow text-sage">Joining us for</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {events.map((e) => (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() => toggle(e.name)}
                        aria-pressed={chosen.includes(e.name)}
                        className={`rounded-full px-4 py-2 text-sm transition ${chosen.includes(e.name) ? 'bg-blush text-moss' : 'border border-sage/30 text-moss/60'}`}
                      >
                        {chosen.includes(e.name) && <Check size={12} className="mr-1 inline" />}
                        {e.name}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <label className="block">
            <span className="eyebrow text-sage">A note for the couple (optional)</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-2 w-full resize-none rounded-xl border border-sage/30 bg-white px-4 py-3 outline-none transition focus:border-sage-deep focus:ring-2 focus:ring-sage-light"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Btn type="submit" icon={MessageCircle} className="flex-1">
              Send via WhatsApp
            </Btn>
            <Btn
              variant="outline"
              icon={Mail}
              className="flex-1"
              onClick={() => {
                if (validate()) window.location.href = mailtoUrl(rsvp.email, `RSVP — ${bride.first} & ${groom.first}`, message());
              }}
            >
              Send by email
            </Btn>
          </div>
        </form>
      </Reveal>
    </section>
  );
}

export function Finale() {
  const { finale, bride, groom, hashtag, timeZone } = wedding;
  return (
    <>
      <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
        <Img src={finale.photo} alt={`${bride.first} and ${groom.first}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-moss/90 via-moss/30 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-cream">
          <Reveal>
            <p className="font-script text-5xl text-blush sm:text-7xl">See you in the garden</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-cream/85">{finale.message}</p>
            <p className="mt-8 font-display text-3xl">
              {bride.first} <span className="font-script text-blush">&amp;</span> {groom.first}
            </p>
            <p className="eyebrow mt-2 text-sage-light">{longDate(mainEvent.start, timeZone)}</p>
          </Reveal>
        </div>
      </section>
      <footer className="bg-cream px-6 py-12 text-center">
        <p className="font-script text-3xl text-sage-deep">{hashtag}</p>
        <p className="mt-2 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-moss/60">
          Made with <Heart size={12} className="fill-rose text-rose" /> for our families
        </p>
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-3 border-t border-sage/20 pt-6 text-xs uppercase tracking-[0.18em] text-moss/50 sm:flex-row">
          <a href={dashboardUrl()} className="flex items-center gap-2 hover:text-sage-deep">
            <ArrowLeft size={13} /> The Invitation Atelier
          </a>
          <span>Placeholder photographs via Unsplash</span>
        </div>
      </footer>
    </>
  );
}
