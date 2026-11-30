import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { Img, Lightbox, imageUrl } from '@wedding/shared';
import { wedding } from '../data/wedding.js';
import { Heading, ease } from './ui.jsx';

const SLIDE_MS = 6000;

/** A full-screen cinematic slideshow with Ken Burns motion, thumbnails and a lightbox. */
export default function Gallery() {
  const images = wedding.gallery;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  const go = (step) => {
    setDir(step);
    setI((p) => (p + step + images.length) % images.length);
  };

  useEffect(() => {
    if (!playing || lightbox !== null) return;
    const id = setTimeout(() => go(1), SLIDE_MS);
    return () => clearTimeout(id);
  }, [i, playing, lightbox]); // eslint-disable-line react-hooks/exhaustive-deps

  // preload next
  useEffect(() => {
    const n = new Image();
    n.src = imageUrl(images[(i + 1) % images.length].src, { w: 1920 });
  }, [i, images]);

  const img = images[i];

  return (
    <section id="gallery" className="relative bg-wine-950">
      <div className="velvet px-5 pb-16 pt-24 sm:pt-32">
        <Heading eyebrow="Frames from our royal story" title="The Wedding Gallery" />
      </div>

      <div
        className="relative h-[85svh] min-h-[520px] overflow-hidden bg-black"
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => setPlaying(true)}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={img.src}
            className="absolute inset-0"
            custom={dir}
            initial={{ opacity: 0, scale: 1.12, x: dir * 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: SLIDE_MS / 1000 + 1.2, ease: 'linear' }, x: { duration: 1.4, ease } }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Img src={img.src} alt={img.caption} sizes="100vw" fade={false} className="h-full w-full select-none object-cover" />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-950 via-transparent to-wine-950/40" />
        <div className="pointer-events-none absolute inset-5 border border-gold/25 sm:inset-8" />

        {/* caption */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-28 sm:px-14 sm:pb-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
            >
              <p className="label text-gold">
                {String(i + 1).padStart(2, '0')} <span className="text-gold/40">/ {String(images.length).padStart(2, '0')}</span>
              </p>
              <h3 className="mt-3 font-display text-4xl text-ivory sm:text-6xl">{img.caption}</h3>
              <p className="mt-2 font-serif text-xl italic text-cream/80">{img.note}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* controls */}
        <div className="absolute bottom-24 right-6 flex items-center gap-2 sm:bottom-28 sm:right-14">
          <CtrlBtn onClick={() => setPlaying((p) => !p)} label={playing ? 'Pause slideshow' : 'Play slideshow'}>
            {playing ? <Pause size={15} strokeWidth={1.4} /> : <Play size={15} strokeWidth={1.4} />}
          </CtrlBtn>
          <CtrlBtn onClick={() => go(-1)} label="Previous photo">
            <ChevronLeft size={18} strokeWidth={1.4} />
          </CtrlBtn>
          <CtrlBtn onClick={() => go(1)} label="Next photo">
            <ChevronRight size={18} strokeWidth={1.4} />
          </CtrlBtn>
          <CtrlBtn onClick={() => setLightbox(i)} label="View full screen">
            <Maximize2 size={15} strokeWidth={1.4} />
          </CtrlBtn>
        </div>

        {/* thumbnails + progress */}
        <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2 px-6 sm:bottom-10">
          {images.map((t, n) => (
            <button
              key={t.src}
              onClick={() => {
                setDir(n > i ? 1 : -1);
                setI(n);
              }}
              aria-label={`Show photo ${n + 1}: ${t.caption}`}
              className={`relative h-12 w-9 shrink-0 overflow-hidden border transition-all duration-500 sm:h-16 sm:w-12 ${
                n === i ? 'border-gold opacity-100' : 'border-transparent opacity-50 hover:opacity-90'
              }`}
            >
              <img src={imageUrl(t.src, { w: 120, h: 160, q: 50 })} alt="" className="h-full w-full object-cover" loading="lazy" />
              {n === i && playing && lightbox === null && (
                <motion.span
                  key={`p-${i}`}
                  className="absolute bottom-0 left-0 h-0.5 bg-gold"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        images={images}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
        theme={{ backdrop: 'bg-wine-950/[.97] text-ivory', caption: 'font-display text-2xl tracking-wide text-ivory', meta: 'text-gold' }}
      />
    </section>
  );
}

function CtrlBtn({ children, onClick, label }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-wine-950/40 text-gold backdrop-blur transition hover:border-gold hover:bg-gold hover:text-wine-950"
    >
      {children}
    </button>
  );
}
