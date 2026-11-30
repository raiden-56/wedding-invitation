import { useState } from 'react';
import { Img, Lightbox } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { ImageReveal, Line, Reveal, SectionLabel } from './ui.jsx';

/**
 * Asymmetric editorial grid. Each slot pairs a column span with an aspect ratio
 * and an optional vertical offset; photos fill slots in order.
 */
const slots = [
  'col-span-2 md:col-span-7 aspect-[4/5]',
  'col-span-1 md:col-span-5 aspect-[3/4] md:mt-40',
  'col-span-1 md:col-span-4 aspect-[3/4] md:-mt-24',
  'col-span-2 md:col-span-4 aspect-[4/5]',
  'col-span-1 md:col-span-4 aspect-[3/4] md:mt-24',
  'col-span-1 md:col-span-5 aspect-[4/5]',
  'col-span-2 md:col-span-7 aspect-[16/11] md:mt-20',
  'col-span-1 md:col-span-6 aspect-[5/6]',
  'col-span-1 md:col-span-5 md:col-start-8 aspect-[3/4] md:mt-28',
];

export default function Moments() {
  const [index, setIndex] = useState(null);
  const images = wedding.moments;

  return (
    <section id="moments" className="bg-paper px-5 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <SectionLabel no="03" title="Our Moments" />
            <h2 className="display mt-12 text-6xl leading-[0.95] sm:text-8xl">
              <Line>A photo</Line>
              <Line delay={0.1} className="italic text-smoke">
                essay.
              </Line>
            </h2>
          </div>
          <Reveal className="max-w-xs text-sm leading-relaxed text-smoke md:text-right">
            Fragments of the years between hello and forever. Select any photograph to view it full screen.
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-3 sm:mt-28 sm:gap-5 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
          {images.map((img, i) => (
            <figure key={img.src} className={slots[i % slots.length].replace(/aspect-\[[^\]]+\]/, '')}>
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4"
                aria-label={`View photo: ${img.caption}`}
              >
                <ImageReveal className={`${slots[i % slots.length].match(/aspect-\[[^\]]+\]/)[0]} bg-sand`} delay={(i % 3) * 0.08}>
                  <Img
                    src={img.src}
                    alt={img.caption}
                    sizes="(min-width: 768px) 50vw, 50vw"
                    widths={[400, 640, 960, 1280, 1600]}
                    className="h-full w-full object-cover grayscale-[25%] saturate-[.85] transition-all duration-[1400ms] ease-[var(--ease-soft)] group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:saturate-100"
                  />
                </ImageReveal>
                <span className="kicker pointer-events-none absolute bottom-3 right-3 bg-paper/90 px-3 py-1.5 text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  View
                </span>
              </button>
              <figcaption className="mt-3 flex gap-3 text-xs text-smoke sm:text-sm">
                <span className="display italic text-stone">fig. {String(i + 1).padStart(2, '0')}</span>
                <span>{img.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
        theme={{
          backdrop: 'bg-paper text-ink',
          caption: 'font-[family-name:var(--font-display)] text-2xl italic text-ink',
          meta: 'text-smoke',
        }}
      />
    </section>
  );
}
