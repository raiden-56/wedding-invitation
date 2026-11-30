import { AnimatePresence, motion } from 'framer-motion';
import { longDate, time, useCountdown } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';
import { Mandala } from './Ornaments.jsx';
import { Heading, Reveal } from './ui.jsx';

const R = 52;
const C = 2 * Math.PI * R;

function Dial({ value, max, label, delay }) {
  const frac = Math.min(1, value / max);
  const v = String(value).padStart(2, '0');
  return (
    <Reveal delay={delay} className="flex flex-col items-center">
      <div className="relative h-28 w-28 sm:h-40 sm:w-40">
        <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
          <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(212,175,106,.15)" strokeWidth="1.5" />
          <motion.circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke="url(#dialGold)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={C}
            animate={{ strokeDashoffset: C * (1 - frac) }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
          <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(212,175,106,.25)" strokeWidth=".6" strokeDasharray="1 3" />
          <defs>
            <linearGradient id="dialGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0dcaa" />
              <stop offset="100%" stopColor="#a9823b" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={v}
              initial={{ y: 30, opacity: 0, filter: 'blur(4px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -30, opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.5 }}
              className="font-display text-4xl tabular-nums text-ivory sm:text-6xl"
            >
              {v}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <span className="label mt-4 text-gold">{label}</span>
    </Reveal>
  );
}

export default function Countdown() {
  const t = useCountdown(mainEvent.start);
  return (
    <section id="countdown" className="velvet relative overflow-hidden px-5 py-24 sm:py-32">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 animate-[spin_120s_linear_infinite] text-gold/[.08]" />
      <div className="relative">
        <Heading eyebrow="The auspicious hour approaches" title="Until the Pheras" />
        {t.done ? (
          <p className="mt-14 text-center font-script text-6xl text-gold">The celebrations have begun</p>
        ) : (
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-y-10 sm:mt-20 md:grid-cols-4">
            <Dial value={t.days} max={Math.max(365, t.days)} label="Days" delay={0} />
            <Dial value={t.hours} max={24} label="Hours" delay={0.1} />
            <Dial value={t.minutes} max={60} label="Minutes" delay={0.2} />
            <Dial value={t.seconds} max={60} label="Seconds" delay={0.3} />
          </div>
        )}
        <Reveal className="mt-14 text-center">
          <p className="font-serif text-xl italic text-cream/80">
            {longDate(mainEvent.start, wedding.timeZone)} · {time(mainEvent.start, wedding.timeZone)} · {mainEvent.venue.hall}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
