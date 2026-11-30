import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarPlus, Navigation } from 'lucide-react';
import { Img, downloadICS, fullAddress, googleMapsDirections, longDate, time } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Line, Reveal, Rule, SectionLabel, TextAction } from './ui.jsx';
import { CopyAction } from './WeddingDay.jsx';

export default function Reception() {
  const { reception, timeZone, bride, groom } = wedding;
  const v = reception.venue;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  const ev = {
    title: `${bride.first} & ${groom.first} — Reception`,
    start: reception.start,
    end: reception.end,
    description: `${reception.note} Dress: ${reception.dress}.`,
    location: `${v.area}, ${fullAddress(v)}`,
  };

  const details = [
    { k: 'Date', v: longDate(reception.start, timeZone) },
    { k: 'Time', v: `${time(reception.start, timeZone)} onwards` },
    { k: 'Venue', v: v.name, sub: `${v.area} · ${v.address}` },
  ];

  return (
    <section id="reception" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink text-ivory">
      <motion.div style={{ y }} className="absolute inset-[-10%_0]">
        <Img src={reception.photo} alt="The reception setting" className="h-full w-full object-cover opacity-60 grayscale-[35%]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-5 py-24 sm:px-10 sm:py-32">
        <SectionLabel no="05" title="The Reception" dark />

        <div>
          <h2 className="display text-[18vw] leading-[0.85] sm:text-[9rem] lg:text-[11rem]">
            <Line>An evening</Line>
            <Line delay={0.1} className="italic text-ivory/70">
              to remember.
            </Line>
          </h2>
          <Reveal className="mt-8 max-w-md text-base leading-relaxed text-ivory/75">
            {reception.note} Dress: {reception.dress.toLowerCase()}.
          </Reveal>

          <div className="mt-14">
            <Rule dark />
            <dl className="grid sm:grid-cols-3">
              {details.map((d, i) => (
                <Reveal key={d.k} delay={i * 0.1} className="border-b border-ivory/20 py-6 sm:border-b-0 sm:pr-8">
                  <dt className="kicker text-ivory/50">{d.k}</dt>
                  <dd className="display mt-2 text-2xl sm:text-3xl">{d.v}</dd>
                  {d.sub && <dd className="mt-1 text-sm text-ivory/60">{d.sub}</dd>}
                </Reveal>
              ))}
            </dl>
            <Rule dark />
          </div>

          <Reveal className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <TextAction href={googleMapsDirections(v)} icon={Navigation} dark>
              Directions
            </TextAction>
            <TextAction onClick={() => downloadICS(ev, 'isha-arjun-reception.ics')} icon={CalendarPlus} dark>
              Add to calendar
            </TextAction>
            <CopyAction venue={v} dark />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
