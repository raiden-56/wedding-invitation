import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { Img, Lightbox } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { SectionHeading, ease } from './ui.jsx';

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const images = wedding.gallery;

  return (
    <section id="gallery" className="paper relative px-4 py-24 sm:px-8 sm:py-32">
      <SectionHeading eyebrow="Moments in frame" title="The" accent="Gallery" />

      <div className="mx-auto mt-16 max-w-6xl columns-2 gap-3 sm:mt-20 sm:gap-5 lg:columns-3">
        {images.map((img, i) => (
          <motion.figure
            key={img.src}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease, delay: (i % 3) * 0.12 }}
            className="mb-3 break-inside-avoid sm:mb-5"
          >
            <button
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden bg-beige outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label={`Open photo: ${img.caption}`}
            >
              <Img
                src={img.src}
                alt={img.caption}
                sizes="(min-width: 1024px) 33vw, 50vw"
                widths={[400, 640, 900, 1200]}
                className="w-full transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                <Expand size={16} strokeWidth={1.3} className="ml-auto text-ivory" />
              </div>
              <span className="pointer-events-none absolute inset-2 border border-ivory/0 transition-all duration-700 group-hover:border-ivory/50" />
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
              <span className="font-serif text-base italic text-umber sm:text-lg">{img.caption}</span>
              <span className="hidden shrink-0 text-[9px] uppercase tracking-[0.3em] text-gold sm:inline">{img.note}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onChange={setIndex}
        theme={{
          backdrop: 'bg-[#1d1712]/[.97] text-ivory',
          caption: 'font-serif text-2xl italic text-ivory',
          meta: 'text-champagne',
        }}
      />
    </section>
  );
}
