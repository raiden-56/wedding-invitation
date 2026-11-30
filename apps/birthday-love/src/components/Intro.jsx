import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail } from 'lucide-react';
import { EASE, Floaters, heartsBurst } from '@wedding/shared';
import { birthday } from '../data/birthday.js';

const HEART = 'M50 88 C20 66 6 50 6 32 C6 18 17 8 30 8 C39 8 46 13 50 20 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 88Z';

/** Envelope with a heart-shaped wax seal; the flap opens and the letter rises out. */
export default function Intro({ onOpen, onStart }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    if (open) return;
    setOpen(true);
    onStart?.();
    setTimeout(() => heartsBurst(['#e79aa8', '#f7c6cf', '#d8b26e']), 900);
    setTimeout(onOpen, 2600);
  };

  return (
    <motion.div className="blush-wash fixed inset-0 z-[80] overflow-hidden bg-ivory" exit={{ opacity: 0, y: '-6%' }} transition={{ duration: 1, ease: EASE }}>
      <Floaters kind="petals" count={18} colors={['#f7c6cf', '#e79aa8', '#f7d2bd']} size={[10, 18]} />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={open ? { opacity: 0 } : { opacity: 1, y: 0 }} transition={{ duration: 1 }} className="font-script text-4xl text-rosewood sm:text-5xl">
          {birthday.intro}
        </motion.p>

        <div className="relative mt-12 aspect-[3/2] w-[min(86vw,440px)]" style={{ perspective: 1200 }}>
          <div className="absolute inset-0 rounded-md bg-[#f3c8cf] shadow-[0_40px_70px_-30px_rgba(90,42,54,.45)]" />
          <motion.div
            className="absolute inset-x-[7%] top-[6%] z-10 flex h-[88%] flex-col items-center justify-center rounded bg-white"
            animate={open ? { y: '-58%' } : { y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: open ? 0.9 : 0 }}
          >
            <p className="font-hand text-3xl text-rosewood">for you, {birthday.name}</p>
            <Heart className="mt-2 fill-rose text-rose" size={22} />
          </motion.div>
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full" aria-hidden="true">
            <path d="M0 0 L150 112 L0 200Z" fill="#f7d3d9" />
            <path d="M300 0 L150 112 L300 200Z" fill="#f5ccd3" />
            <path d="M0 200 L150 96 L300 200Z" fill="#f2c2cb" />
          </svg>
          <motion.svg
            viewBox="0 0 300 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 h-[60%] w-full origin-top"
            style={{ zIndex: 30 }}
            animate={open ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 30 }}
            transition={{ rotateX: { duration: 0.9, ease: EASE, delay: 0.25 }, zIndex: { delay: 0.7, duration: 0 } }}
            aria-hidden="true"
          >
            <path d="M0 0 L300 0 L150 120Z" fill="#f9dbe0" />
          </motion.svg>
          <motion.button
            onClick={go}
            aria-label="Open your letter"
            className="absolute left-1/2 top-[60%] z-40 h-20 w-20 -translate-x-1/2 -translate-y-1/2"
            whileHover={{ scale: 1.08 }}
            animate={open ? { scale: [1, 1.2, 0], opacity: [1, 1, 0], rotate: 20 } : { scale: [1, 1.06, 1] }}
            transition={open ? { duration: 0.6 } : { duration: 1.6, repeat: Infinity }}
          >
            <svg viewBox="0 0 100 96" className="h-full w-full drop-shadow-[0_6px_8px_rgba(90,42,54,.35)]">
              <defs>
                <radialGradient id="seal" cx="35%" cy="30%" r="75%">
                  <stop offset="0%" stopColor="#e88a9b" />
                  <stop offset="60%" stopColor="#b8586b" />
                  <stop offset="100%" stopColor="#7d3343" />
                </radialGradient>
              </defs>
              <path d={HEART} fill="url(#seal)" />
              <path d={HEART} fill="none" stroke="#5a2a36" strokeOpacity=".3" strokeWidth="2" transform="translate(10 9) scale(.8)" />
              <text x="50" y="56" textAnchor="middle" fontFamily="Pinyon Script" fontSize="30" fill="#f6dfa8">
                {birthday.name[0]}
              </text>
            </svg>
          </motion.button>
        </div>

        <motion.button
          onClick={go}
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          className="mt-12 flex items-center gap-2 rounded-full bg-rosewood px-7 py-3.5 font-sans text-xs uppercase tracking-[0.25em] text-ivory shadow-lg transition hover:bg-wine"
        >
          <Mail size={15} /> Open Your Letter
        </motion.button>
      </div>
    </motion.div>
  );
}
