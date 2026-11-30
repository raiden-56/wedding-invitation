import { longDate, timeRange } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Line, Reveal, Rule, SectionLabel } from './ui.jsx';

export default function Invitation() {
  const { parents, bride, groom, ceremony, timeZone, invitationText } = wedding;
  const details = [
    { k: 'Date', v: longDate(ceremony.start, timeZone) },
    { k: 'Time', v: timeRange(ceremony.start, ceremony.end, timeZone) },
    { k: 'Venue', v: ceremony.venue.name, sub: `${ceremony.venue.area}, Goa` },
  ];

  return (
    <section id="invitation" className="bg-paper px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-5xl">
        <SectionLabel no="01" title="The Invitation" />

        <div className="mt-16 grid gap-10 sm:mt-24 sm:grid-cols-2">
          {[parents.bride, parents.groom].map((p, i) => (
            <Reveal key={p.label} delay={i * 0.1} className={i === 1 ? 'sm:text-right' : ''}>
              <p className="kicker text-stone">{p.label}</p>
              <p className="display mt-3 text-3xl sm:text-4xl">{p.names}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-16 max-w-xl text-center sm:mt-24">
          <p className="text-base leading-relaxed text-smoke sm:text-lg">{invitationText}</p>
        </Reveal>

        <h2 className="display mt-14 text-center text-[17vw] leading-[0.9] sm:text-[8.5rem]">
          <Line>{bride.full}</Line>
          <Line delay={0.1} className="text-[0.35em] italic text-smoke">
            and
          </Line>
          <Line delay={0.2}>{groom.full}</Line>
        </h2>

        <div className="mt-20 sm:mt-28">
          <Rule />
          <dl className="grid divide-ink/15 sm:grid-cols-3 sm:divide-x">
            {details.map((d, i) => (
              <Reveal key={d.k} delay={i * 0.1} className="border-b border-ink/15 py-7 sm:border-b-0 sm:px-8 sm:py-10 sm:first:pl-0">
                <dt className="kicker text-stone">{d.k}</dt>
                <dd className="display mt-3 text-2xl sm:text-3xl">{d.v}</dd>
                {d.sub && <dd className="mt-1 text-sm text-smoke">{d.sub}</dd>}
              </Reveal>
            ))}
          </dl>
          <Rule />
        </div>
      </div>
    </section>
  );
}
