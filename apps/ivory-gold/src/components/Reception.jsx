import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation, Shirt } from 'lucide-react';
import { Img, downloadICS, fullAddress, googleCalendarUrl, googleMapsDirections, longDate, time } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Divider } from './Ornaments.jsx';
import { CopyAddress } from './Ceremony.jsx';
import { Action, Reveal } from './ui.jsx';

export default function Reception() {
  const { reception, timeZone, bride, groom } = wedding;
  const v = reception.venue;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  const ev = {
    title: `Reception · ${bride.first} & ${groom.first}`,
    start: reception.start,
    end: reception.end,
    description: `${reception.note}. Dress code: ${reception.dressCode}.`,
    location: fullAddress(v),
  };

  const rows = [
    { icon: Clock, label: 'When', value: `${longDate(reception.start, timeZone)}`, sub: `${time(reception.start, timeZone)} onwards` },
    { icon: MapPin, label: 'Where', value: v.name, sub: `${v.hall} · ${v.address}` },
    { icon: Shirt, label: 'Dress code', value: reception.dressCode },
  ];

  return (
    <section id="reception" ref={ref} className="relative overflow-hidden bg-ink text-ivory">
      <motion.div style={{ y }} className="absolute inset-[-12%_0]">
        <Img src={reception.photo} alt="The reception lawns at dusk" className="h-full w-full object-cover opacity-55" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/30" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center px-5 py-24 sm:px-8 md:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow text-champagne">An evening of celebration</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-serif text-6xl font-light leading-[0.95] sm:text-8xl">
              The <em className="text-champagne">Reception</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <Divider className="mt-7 text-champagne" width={180} />
            <p className="mt-6 max-w-md font-serif text-xl italic leading-relaxed text-ivory/80">{reception.note} — join us as we raise a toast to new beginnings.</p>
          </Reveal>

          <dl className="mt-10 space-y-6">
            {rows.map((r, i) => (
              <Reveal key={r.label} delay={0.25 + i * 0.08} className="flex gap-4 border-t border-ivory/15 pt-5">
                <r.icon size={18} strokeWidth={1.2} className="mt-1 shrink-0 text-champagne" />
                <div>
                  <dt className="eyebrow text-beige/70">{r.label}</dt>
                  <dd className="mt-1 font-serif text-2xl">{r.value}</dd>
                  {r.sub && <dd className="mt-0.5 text-sm text-ivory/65">{r.sub}</dd>}
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-3">
            <Action href={googleMapsDirections(v)} icon={Navigation} variant="light">
              Directions
            </Action>
            <Action onClick={() => downloadICS(ev, 'aarohi-kabir-reception.ics')} icon={CalendarPlus} variant="light">
              Add to Calendar
            </Action>
            <CopyAddress venue={v} variant="light" />
          </Reveal>
          <a
            href={googleCalendarUrl(ev)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-[11px] uppercase tracking-[0.2em] text-ivory/60 underline decoration-champagne/40 underline-offset-4 hover:text-champagne"
          >
            or add to Google Calendar
          </a>
        </div>
      </div>
    </section>
  );
}
