import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Check, Copy, MapPin, Navigation } from 'lucide-react';
import {
  appleMapsDirections,
  dayNum,
  downloadICS,
  fullAddress,
  googleCalendarUrl,
  googleMapsDirections,
  monthName,
  timeRange,
  useCopyToClipboard,
  useCountdown,
  weekday,
  yearNum,
} from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Line, Reveal, Rule, SectionLabel, TextAction } from './ui.jsx';

export function CopyAction({ venue, dark }) {
  const [copied, copy] = useCopyToClipboard();
  return (
    <TextAction onClick={() => copy(fullAddress(venue))} icon={copied ? Check : Copy} dark={dark} aria-live="polite">
      {copied ? 'Copied' : 'Copy address'}
    </TextAction>
  );
}

function Unit({ value, label }) {
  const v = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center px-2 py-8 sm:py-12">
      <div className="relative h-[1em] overflow-hidden text-6xl leading-none sm:text-8xl lg:text-9xl">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={v}
            className="display block tabular-nums"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="kicker mt-4 text-stone">{label}</span>
    </div>
  );
}

export const ceremonyEvent = () => {
  const { ceremony, bride, groom } = wedding;
  return {
    title: `${bride.first} & ${groom.first} — The Wedding`,
    start: ceremony.start,
    end: ceremony.end,
    description: `${ceremony.note} Dress: ${ceremony.dress}.`,
    location: `${ceremony.venue.area}, ${fullAddress(ceremony.venue)}`,
  };
};

export default function WeddingDay() {
  const { ceremony, timeZone } = wedding;
  const v = ceremony.venue;
  const t = useCountdown(ceremony.start);

  const rows = [
    { k: 'Ceremony', v: timeRange(ceremony.start, ceremony.end, timeZone), sub: ceremony.note },
    { k: 'Venue', v: v.name, sub: v.area },
    { k: 'Address', v: v.address },
    { k: 'Dress', v: ceremony.dress },
  ];

  return (
    <section id="wedding-day" className="bg-ivory px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel no="04" title="The Wedding Day" />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="display text-[42vw] leading-[0.75] tracking-[-0.05em] sm:text-[16rem] lg:text-[18rem]">
              <Line>{dayNum(ceremony.start, timeZone)}</Line>
            </div>
            <div className="mt-6 flex items-baseline gap-4">
              <span className="display text-4xl italic sm:text-5xl">{monthName(ceremony.start, timeZone)}</span>
              <span className="kicker text-smoke">
                {weekday(ceremony.start, timeZone)} · {yearNum(ceremony.start, timeZone)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <dl>
              {rows.map((r, i) => (
                <Reveal key={r.k} delay={i * 0.08} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-ink/15 py-6 sm:grid-cols-[9rem_1fr]">
                  <dt className="kicker pt-1.5 text-stone">{r.k}</dt>
                  <dd>
                    <span className="display text-2xl sm:text-3xl">{r.v}</span>
                    {r.sub && <span className="mt-1 block text-sm text-smoke">{r.sub}</span>}
                  </dd>
                </Reveal>
              ))}
            </dl>
            <Rule />
            <Reveal className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <TextAction href={googleMapsDirections(v)} icon={Navigation}>
                Google Maps
              </TextAction>
              <TextAction href={appleMapsDirections(v)} icon={MapPin}>
                Apple Maps
              </TextAction>
              <TextAction onClick={() => downloadICS(ceremonyEvent(), 'isha-arjun-wedding.ics')} icon={CalendarPlus}>
                Add to calendar
              </TextAction>
              <CopyAction venue={v} />
            </Reveal>
            <a
              href={googleCalendarUrl(ceremonyEvent())}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-xs text-smoke underline decoration-ink/20 underline-offset-4 hover:text-ink"
            >
              Prefer Google Calendar?
            </a>
          </div>
        </div>

        {/* countdown */}
        <div className="mt-28 sm:mt-36">
          <div className="flex items-center justify-between">
            <span className="kicker text-smoke">Until we say “I do”</span>
            <span className="kicker text-smoke">{t.done ? 'Today' : 'Live'}</span>
          </div>
          <Rule className="mt-4" />
          {t.done ? (
            <p className="display py-14 text-center text-5xl italic">Today is the day.</p>
          ) : (
            <div className="grid grid-cols-2 divide-ink/15 sm:grid-cols-4 sm:divide-x">
              <Unit value={t.days} label="Days" />
              <Unit value={t.hours} label="Hours" />
              <Unit value={t.minutes} label="Minutes" />
              <Unit value={t.seconds} label="Seconds" />
            </div>
          )}
          <Rule />
        </div>
      </div>
    </section>
  );
}
