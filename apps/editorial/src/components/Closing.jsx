import { ArrowLeft, ArrowUp } from 'lucide-react';
import { Img, dashboardUrl, dotDate, scrollToId } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ImageReveal, Line, Reveal, Rule, SectionLabel } from './ui.jsx';

export default function Closing() {
  const { closing, bride, groom, ceremony, timeZone, hashtag } = wedding;

  return (
    <>
      <section className="bg-paper px-5 pb-20 pt-28 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <SectionLabel no="06" title="Thank You" />

          <div className="relative mt-16 grid gap-10 md:grid-cols-12 md:items-end">
            <ImageReveal from="bottom" className="aspect-[4/5] bg-sand md:col-span-7">
              <Img src={closing.photo} alt={`${bride.first} and ${groom.first} at sunset`} sizes="(min-width: 768px) 58vw, 100vw" className="h-full w-full object-cover" />
            </ImageReveal>

            <div className="md:col-span-5 md:-ml-24 md:pb-10">
              <h2 className="display relative text-[24vw] italic leading-[0.8] mix-blend-multiply sm:text-[8rem] lg:text-[9.5rem] xl:text-[11rem]">
                <Line>Thank</Line>
                <Line delay={0.1}>you.</Line>
              </h2>
              <Reveal delay={0.2} className="mt-10 max-w-sm md:ml-24">
                <p className="text-base leading-[1.8] text-smoke">{closing.message}</p>
                <p className="display mt-8 text-3xl">
                  {bride.first} <span className="italic text-smoke">&amp;</span> {groom.first}
                </p>
                <p className="kicker mt-2 text-smoke">{dotDate(ceremony.start, timeZone, '.')}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-paper px-5 pb-10 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <Rule />
          <div className="grid gap-8 py-10 text-sm text-smoke md:grid-cols-3">
            <div>
              <p className="kicker text-ink">Colophon</p>
              <p className="mt-3 max-w-xs leading-relaxed">
                Set in Bodoni Moda &amp; Inter Tight. Photographs are placeholders via Unsplash. Printed on the internet, with love.
              </p>
            </div>
            <div className="md:text-center">
              <p className="display text-4xl italic text-ink">{hashtag}</p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <button onClick={() => scrollToId('top')} className="kicker flex items-center gap-2 text-ink">
                Back to cover <ArrowUp size={13} strokeWidth={1.3} />
              </button>
              <a href={dashboardUrl()} className="kicker flex items-center gap-2 hover:text-ink">
                <ArrowLeft size={13} strokeWidth={1.3} /> The Invitation Atelier
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
