import { longDate, time } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Filigree, GoldDivider, Mandala } from './Ornaments.jsx';
import { Letters, Reveal } from './ui.jsx';

function House({ fam, delay }) {
  return (
    <Reveal delay={delay} className="text-center">
      <p className="label text-gold-deep">{fam.city}</p>
      <h3 className="mt-3 font-display text-2xl text-wine-800 sm:text-3xl">{fam.house}</h3>
      <p className="mx-auto mt-4 max-w-xs font-serif text-base italic leading-relaxed text-cocoa/75">{fam.elders}</p>
      <div className="mx-auto my-4 h-px w-12 bg-gold-deep/50" />
      <p className="mx-auto max-w-xs font-serif text-lg leading-relaxed text-wine-900">{fam.parents}</p>
    </Reveal>
  );
}

export default function Families() {
  const { families, bride, groom, invocation, invocationLine, timeZone } = wedding;
  return (
    <section id="families" className="parchment relative overflow-hidden text-wine-900">
      <div className="royal-border opacity-80" />
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 animate-[spin_160s_linear_infinite] text-gold-deep/[.07]" />

      <div className="relative mx-auto max-w-5xl px-5 py-24 sm:py-32">
        <div className="relative border border-gold-deep/30 px-5 py-16 sm:px-14 sm:py-20">
          <Filigree className="absolute left-2 top-2 w-14 text-gold-deep sm:w-20" />
          <Filigree className="absolute right-2 top-2 w-14 -scale-x-100 text-gold-deep sm:w-20" />
          <Filigree className="absolute bottom-2 left-2 w-14 -scale-y-100 text-gold-deep sm:w-20" />
          <Filigree className="absolute bottom-2 right-2 w-14 -scale-100 text-gold-deep sm:w-20" />

          <Reveal className="text-center">
            <p className="font-deva text-2xl text-wine-700 sm:text-3xl">{invocation}</p>
            <p className="mt-2 font-serif text-base italic text-cocoa/70">{invocationLine}</p>
            <p className="label mt-10 text-gold-deep">The families invite you</p>
          </Reveal>

          <div className="mt-12 grid items-center gap-12 md:grid-cols-[1fr_auto_1fr] md:gap-8">
            <House fam={families.bride} delay={0.1} />
            <Reveal delay={0.2} className="flex items-center justify-center">
              <span className="font-script text-6xl text-gold-deep">&amp;</span>
            </Reveal>
            <House fam={families.groom} delay={0.3} />
          </div>

          <Reveal delay={0.1} className="mt-14 text-center">
            <GoldDivider className="mx-auto text-gold-deep" width={220} />
            <p className="mx-auto mt-8 max-w-xl font-serif text-xl italic leading-relaxed text-cocoa">
              request the honour of your gracious presence and blessings at the auspicious wedding of their beloved {families.bride.relation} and{' '}
              {families.groom.relation}
            </p>
          </Reveal>

          <div className="mt-10 text-center">
            <h3 className="font-script text-6xl leading-tight text-wine-700 sm:text-8xl">
              <Letters text={bride.full} inView stagger={0.04} />
            </h3>
            <Reveal delay={0.3}>
              <p className="my-2 font-display text-sm tracking-[0.5em] text-gold-deep">WEDS</p>
            </Reveal>
            <h3 className="font-script text-6xl leading-tight text-wine-700 sm:text-8xl">
              <Letters text={groom.full} inView stagger={0.03} delay={0.3} />
            </h3>
          </div>

          <Reveal className="mt-12 text-center">
            <div className="mx-auto inline-flex flex-col items-center gap-1 border-y border-gold-deep/40 px-8 py-5">
              <p className="font-display text-lg tracking-[0.15em] text-wine-800 sm:text-xl">{longDate(mainEvent.start, timeZone)}</p>
              <p className="font-serif text-lg italic text-cocoa/80">
                Pheras at {time(mainEvent.start, timeZone)} · {mainEvent.venue.name}, Udaipur
              </p>
            </div>
            <p className="mt-8 font-deva text-xl text-wine-700">हम आपकी उपस्थिति के अभिलाषी हैं</p>
            <p className="mt-1 font-serif text-base italic text-cocoa/70">We eagerly await your presence</p>
          </Reveal>
        </div>
      </div>
      <div className="royal-border opacity-80" />
    </section>
  );
}
