import { CalendarPlus, MapPin } from 'lucide-react';
import { downloadICS, fullAddress, googleCalendarUrl, googleMapsDirections, longDate, timeRange } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Divider, FloralCorner, Monogram } from './Ornaments.jsx';
import { Action, Reveal } from './ui.jsx';

export function ceremonyEvent() {
  const { ceremony, bride, groom } = wedding;
  return {
    title: `Wedding of ${bride.first} & ${groom.first}`,
    start: ceremony.start,
    end: ceremony.end,
    description: `${ceremony.muhurthamLabel}: ${timeRange(ceremony.start, ceremony.end, wedding.timeZone)}. ${ceremony.note}.`,
    location: fullAddress(ceremony.venue),
  };
}

export default function Invitation() {
  const { families, bride, groom, ceremony, timeZone, invocation, monogram } = wedding;
  const ev = ceremonyEvent();

  return (
    <section id="invitation" className="paper relative overflow-hidden px-5 py-24 sm:py-32">
      <div className="relative mx-auto max-w-3xl">
        <Reveal y={50} amount={0.15}>
          <div className="frame relative bg-ivory/70 px-6 py-16 text-center shadow-[0_50px_100px_-60px_rgba(91,70,54,.45)] sm:px-16 sm:py-20">
            <FloralCorner className="absolute left-4 top-4 w-20 text-gold/70 sm:w-28" />
            <FloralCorner className="absolute right-4 top-4 w-20 -scale-x-100 text-gold/70 sm:w-28" />
            <FloralCorner className="absolute bottom-4 left-4 w-20 -scale-y-100 text-gold/70 sm:w-28" />
            <FloralCorner className="absolute bottom-4 right-4 w-20 -scale-100 text-gold/70 sm:w-28" />

            <Monogram letters={monogram} className="mx-auto h-16 w-16 text-gold sm:h-20 sm:w-20" />
            <p className="mt-6 font-serif text-base tracking-[0.2em] text-gold-deep">{invocation}</p>
            <p className="mx-auto mt-5 max-w-md font-serif text-lg italic leading-relaxed text-umber">
              With the blessings of the Almighty and our beloved elders
            </p>

            <Divider className="mx-auto my-8 text-gold" width={160} />

            <p className="font-serif text-xl text-ink sm:text-2xl">{families.bride.parents}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-umber/70">{families.bride.grandparents}</p>
            <p className="mx-auto mt-6 max-w-md font-serif text-lg italic leading-relaxed text-umber">
              request the pleasure of your gracious presence
              <br className="hidden sm:block" /> at the wedding of their {families.bride.relation}
            </p>

            <h3 className="mt-8 font-script text-6xl leading-tight text-gold-deep sm:text-7xl">{bride.full}</h3>
            <p className="my-3 font-serif text-xl italic text-umber">with</p>
            <h3 className="font-script text-6xl leading-tight text-gold-deep sm:text-7xl">{groom.full}</h3>

            <p className="mx-auto mt-6 max-w-md font-serif text-lg italic text-umber">
              {families.groom.relation} of {families.groom.parents}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-umber/70">{families.groom.grandparents}</p>

            <Divider className="mx-auto my-10 text-gold" width={160} />

            <dl className="grid gap-8 border-y border-gold/25 py-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gold/25">
              <div className="px-4">
                <dt className="eyebrow text-gold">Date</dt>
                <dd className="mt-3 font-serif text-xl text-ink">{longDate(ceremony.start, timeZone)}</dd>
              </div>
              <div className="px-4">
                <dt className="eyebrow text-gold">{ceremony.muhurthamLabel}</dt>
                <dd className="mt-3 font-serif text-xl text-ink">{timeRange(ceremony.start, ceremony.end, timeZone)}</dd>
              </div>
              <div className="px-4">
                <dt className="eyebrow text-gold">Venue</dt>
                <dd className="mt-3 font-serif text-xl text-ink">
                  {ceremony.venue.name}
                  <span className="block text-base italic text-umber">{ceremony.venue.hall}</span>
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Action href={googleMapsDirections(ceremony.venue)} icon={MapPin} variant="solid">
                Get Directions
              </Action>
              <Action onClick={() => downloadICS(ev, 'aarohi-kabir-wedding.ics')} icon={CalendarPlus}>
                Add to Calendar
              </Action>
            </div>
            <a
              href={googleCalendarUrl(ev)}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-[11px] uppercase tracking-[0.2em] text-umber/70 underline decoration-gold/40 underline-offset-4 hover:text-gold-deep"
            >
              or add to Google Calendar
            </a>

            <p className="mx-auto mt-12 max-w-sm font-serif text-lg italic text-umber">
              Kindly grace the occasion with your presence and bless the couple.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
