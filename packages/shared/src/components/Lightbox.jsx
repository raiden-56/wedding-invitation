import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { imageUrl } from '../utils/image.js';
import { useLockBodyScroll } from '../hooks/index.js';

/**
 * Full-screen gallery lightbox.
 * images: [{ src, alt, caption, note? }]
 * index: number | null (null = closed)
 * theme: { backdrop, caption, meta, accent } as class names, to match each invitation.
 */
export function Lightbox({ images, index, onClose, onChange, theme = {} }) {
  const open = index !== null && index !== undefined;
  const [dir, setDir] = useState(0);
  useLockBodyScroll(open);

  const go = (step) => {
    if (!open) return;
    setDir(step);
    onChange((index + step + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const img = open ? images[index] : null;
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className={`fixed inset-0 z-[100] flex flex-col ${theme.backdrop || 'bg-[#0f0c0a]/95 text-white'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6" onClick={(e) => e.stopPropagation()}>
            <span className={`text-xs tracking-[0.3em] ${theme.meta || 'opacity-70'}`}>
              {pad(index + 1)} / {pad(images.length)}
            </span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="grid h-11 w-11 place-items-center rounded-full border border-current/30 transition hover:rotate-90 hover:border-current"
            >
              <X size={18} strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.img
                key={img.src}
                src={imageUrl(img.src, { w: 2000, q: 80 })}
                alt={img.alt || img.caption || ''}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -60, scale: 0.98 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-full max-w-full cursor-grab select-none object-contain shadow-2xl active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>

            <button
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-current/25 transition hover:border-current sm:grid"
            >
              <ChevronLeft size={20} strokeWidth={1.25} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-current/25 transition hover:border-current sm:grid"
            >
              <ChevronRight size={20} strokeWidth={1.25} />
            </button>
          </div>

          <div className="px-6 pb-7 pt-4 text-center sm:pb-9" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait">
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <p className={theme.caption || 'font-serif text-xl italic'}>{img.caption}</p>
                {img.note && <p className={`mt-1 text-[11px] uppercase tracking-[0.3em] ${theme.meta || 'opacity-60'}`}>{img.note}</p>}
              </motion.div>
            </AnimatePresence>
            <div className="mt-4 flex items-center justify-center gap-6 sm:hidden">
              <button onClick={() => go(-1)} aria-label="Previous photo" className="p-2">
                <ChevronLeft size={20} strokeWidth={1.25} />
              </button>
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-60">Swipe</span>
              <button onClick={() => go(1)} aria-label="Next photo" className="p-2">
                <ChevronRight size={20} strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
