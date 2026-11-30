import { CalendarDays, CalendarPlus, Check, Copy, MapPin, Navigation } from 'lucide-react';
import {
  Img,
  appleMapsDirections,
  downloadICS,
  fullAddress,
  googleCalendarUrl,
  googleMapsDirections,
  googleMapsEmbed,
  useCopyToClipboard,
} from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { ArchOutline } from './Ornaments.jsx';
import { toCalendarEvent } from './Events.jsx';
import { Action, Heading, Reveal } from './ui.jsx';

export default function Venue() {
  const { venue, events } = wedding;
  const [copied, copy] = useCopyToClipboard();

  return (
    <section id="venue" className="parchment relative px-5 py-24 text-wine-900 sm:px-8 sm:py-32">
      <Heading eyebrow="Where the celebrations unfold" title="Venue & Directions" light={false} />

      <div className="mx-auto mt-16 grid max-w-6xl items-start gap-12 sm:mt-20 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[5/7]">
            <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'url(#arch)' }}>
              <Img src={venue.photo} alt={venue.name} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
            </div>
            <ArchOutline className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-gold-deep/70" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="label text-gold-deep">The palace</p>
            <h3 className="mt-3 font-display text-4xl leading-tight text-wine-800 sm:text-5xl">{venue.name}</h3>
            <p className="mt-4 flex gap-2 font-serif text-lg text-cocoa">
              <MapPin size={18} strokeWidth={1.3} className="mt-1 shrink-0 text-gold-deep" />
              {venue.address}
            </p>
            <p className="mt-5 max-w-lg font-serif text-xl italic leading-relaxed text-cocoa/80">{venue.description}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <Action href={googleMapsDirections(venue)} icon={Navigation} variant="gold">
              Google Maps
            </Action>
            <Action href={appleMapsDirections(venue)} icon={MapPin} variant="wine">
              Apple Maps
            </Action>
            <Action onClick={() => copy(fullAddress(venue))} icon={copied ? Check : Copy} variant="wine" aria-live="polite">
              {copied ? 'Address copied' : 'Copy address'}
            </Action>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 border-t border-gold-deep/30 pt-8">
            <p className="label text-gold-deep">Add to your calendar</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Action onClick={() => downloadICS(events.map(toCalendarEvent), 'meera-rajveer-all-events.ics')} icon={CalendarPlus} variant="wine">
                All four events (.ics)
              </Action>
              <Action href={googleCalendarUrl(toCalendarEvent(mainEvent))} icon={CalendarDays} variant="wine">
                Google Calendar
              </Action>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="relative mt-10">
            <div className="relative border border-gold-deep/40 p-2">
              <iframe
                title={`Map of ${venue.name}`}
                src={googleMapsEmbed(venue, 14)}
                className="h-72 w-full [filter:sepia(.35)_saturate(.8)_contrast(1.05)]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-4 font-serif text-base italic text-cocoa/70">{venue.stay}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
