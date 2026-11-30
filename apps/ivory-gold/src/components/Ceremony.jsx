import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Check, Copy, MapPin, Navigation } from 'lucide-react';
import {
  Img,
  appleMapsDirections,
  dayNum,
  downloadICS,
  fullAddress,
  googleMapsDirections,
  monthName,
  timeRange,
  useCopyToClipboard,
  useCountdown,
  weekday,
  yearNum,
} from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ceremonyEvent } from './Invitation.jsx';
import { Action, ImageReveal, Reveal, SectionHeading } from './ui.jsx';

function Digit({ value, label }) {
  const v = String(value).padStart(2, '0');
  return (
    <div className="frame relative flex flex-col items-center bg-ivory/80 px-2 py-7 sm:py-9">
      <div className="relative h-14 overflow-hidden sm:h-20">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={v}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="block font-serif text-5xl font-light tabular-nums text-ink sm:text-7xl"
          >
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-[0.35em] text-gold">{label}</span>
    </div>
  );
}

export function Countdown({ target }) {
  const t = useCountdown(target);
  if (t.done) {
    return <p className="text-center font-serif text-3xl italic text-gold-deep">The celebrations have begun ✦</p>;
  }
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-5">
      <Digit value={t.days} label="Days" />
      <Digit value={t.hours} label="Hours" />
      <Digit value={t.minutes} label="Minutes" />
      <Digit value={t.seconds} label="Seconds" />
    </div>
  );
}

export function CopyAddress({ venue, variant = 'outline' }) {
  const [copied, copy] = useCopyToClipboard();
  return (
    <Action onClick={() => copy(fullAddress(venue))} icon={copied ? Check : Copy} variant={variant} aria-live="polite">
      {copied ? 'Copied' : 'Copy Address'}
    </Action>
  );
}

export default function Ceremony() {
  const { ceremony, timeZone } = wedding;
  const v = ceremony.venue;

  return (
    <section id="ceremony" className="paper-cream relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading eyebrow="The sacred vows" title="Wedding" accent="Ceremony" />

      <div className="mx-auto mt-14 max-w-4xl">
        <Reveal>
          <p className="mb-6 text-center font-serif text-xl italic text-umber">Counting down to forever</p>
          <Countdown target={ceremony.start} />
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl items-stretch gap-10 md:grid-cols-2 md:gap-0">
        <ImageReveal className="aspect-[4/5] md:aspect-auto md:min-h-[620px]">
          <Img src={ceremony.photo} alt="The wedding mandap" sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover" />
        </ImageReveal>

        <Reveal className="frame relative flex flex-col justify-center bg-ivory px-7 py-14 sm:px-14" y={40}>
          <div className="flex items-end gap-5">
            <span className="font-serif text-8xl font-light leading-[0.8] text-gold-deep sm:text-9xl">{dayNum(ceremony.start, timeZone)}</span>
            <div className="pb-1">
              <p className="font-serif text-2xl italic text-ink">{monthName(ceremony.start, timeZone)}</p>
              <p className="eyebrow mt-1 text-umber">
                {weekday(ceremony.start, timeZone)} · {yearNum(ceremony.start, timeZone)}
              </p>
            </div>
          </div>

          <div className="mt-10 space-y-6 border-t border-gold/25 pt-8">
            <div>
              <p className="eyebrow text-gold">{ceremony.muhurthamLabel}</p>
              <p className="mt-2 font-serif text-2xl text-ink">{timeRange(ceremony.start, ceremony.end, timeZone)}</p>
              <p className="font-serif text-lg italic text-umber">{ceremony.note}</p>
            </div>
            <div>
              <p className="eyebrow text-gold">Venue</p>
              <p className="mt-2 font-serif text-2xl text-ink">{v.name}</p>
              <p className="font-serif text-lg italic text-umber">{v.hall}</p>
              <p className="mt-2 flex gap-2 text-sm leading-relaxed text-umber/80">
                <MapPin size={15} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold" />
                {v.address}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <Action href={googleMapsDirections(v)} icon={Navigation} variant="solid">
              Google Maps
            </Action>
            <Action href={appleMapsDirections(v)} icon={MapPin}>
              Apple Maps
            </Action>
            <CopyAddress venue={v} />
            <Action onClick={() => downloadICS(ceremonyEvent(), 'aarohi-kabir-wedding.ics')} icon={CalendarPlus}>
              Add to Calendar
            </Action>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
