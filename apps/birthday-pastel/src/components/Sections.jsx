import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Heart, Sparkles, Wand2, X } from 'lucide-react';
import {
  Cake,
  EASE,
  Floaters,
  ImageReveal,
  Img,
  Lightbox,
  Reveal,
  birthdayStatus,
  burst,
  dashboardUrl,
  heartsBurst,
  useCountdown,
  useLockBodyScroll,
} from '@wedding/shared';
import { birthday } from '../data/birthday.js';

const CAKE = { tiers: ['#f6c2d2', '#e9dcf7', '#fff3f6'], drip: '#e59ab2', accent: '#c9a45c', candle: ['#f9d3df', '#d9c8f0', '#fff1c9', '#bfe3f0'] };
const PARTY = ['#f9d3df', '#d9c8f0', '#c9a45c', '#ffffff', '#e59ab2'];

export function Heading({ eyebrow, title }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className="eyebrow text-lavender">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-4 font-serif text-5xl italic text-plum sm:text-6xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.2} className="mt-4 flex justify-center gap-2 text-champagne">
        <Sparkles size={16} />
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const words = `Happy Birthday, ${birthday.name}!`.split(' ');

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div className="h-full w-full" initial={{ scale: 1.15 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.6, ease: EASE }}>
          <Img src={birthday.hero.photo} alt={birthday.hero.alt} priority className="h-full w-full object-cover object-[50%_30%]" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/20 to-lilac/30" />
      <Floaters kind="balloons" count={9} colors={['#f9d3df', '#d9c8f0', '#f2dca6', '#ffffff']} size={[28, 46]} />
      <Floaters kind="sparkles" count={18} colors={['#f2dca6', '#ffffff']} size={[3, 6]} />
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-24 text-center text-cream">
        <h1 className="font-serif text-6xl leading-[1.02] sm:text-8xl">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className={`mr-[0.25em] inline-block ${i === words.length - 1 ? 'font-script text-blush' : 'italic'}`}
              initial={{ opacity: 0, y: 40, rotate: -6 }}
              animate={ready ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ type: 'spring', stiffness: 110, damping: 13, delay: 0.4 + i * 0.18 }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.4, duration: 1 }} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/90">
          {birthday.heroMessage}
        </motion.p>
      </div>
    </section>
  );
}

export function Celebration() {
  const status = birthdayStatus(birthday.birthday);
  const today = birthday.celebrateNow || status.isToday;
  const t = useCountdown(status.next);
  return (
    <section id="celebrate" className="dreamy px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <Reveal className="mx-auto w-full max-w-sm">
          <Cake lit theme={CAKE} candles={5} className="w-full drop-shadow-[0_30px_40px_rgba(77,58,82,.25)]" />
        </Reveal>
        <div className="text-center md:text-left">
          {today ? (
            <Reveal>
              <p className="eyebrow text-lavender">It’s today!</p>
              <h2 className="mt-4 font-script text-7xl text-rose">Let’s celebrate</h2>
              <p className="mt-4 text-lg">Every candle is lit, every balloon is up and every heart here is cheering for you, {birthday.name}.</p>
            </Reveal>
          ) : (
            <Reveal>
              <p className="eyebrow text-lavender">The countdown is on</p>
              <h2 className="mt-4 font-serif text-5xl italic">Until your big day</h2>
              <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
                {[
                  [t.days, 'Days'],
                  [t.hours, 'Hours'],
                  [t.minutes, 'Mins'],
                  [t.seconds, 'Secs'],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-2xl bg-white/70 px-2 py-4 text-center shadow-sm backdrop-blur">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.p key={v} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="font-serif text-4xl tabular-nums sm:text-5xl">
                        {String(v).padStart(2, '0')}
                      </motion.p>
                    </AnimatePresence>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-lavender">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function Memories() {
  const [index, setIndex] = useState(null);
  const images = birthday.memories;
  return (
    <section id="memories" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="Beautiful memories" title="Moments we treasure" />
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
        {images.map((m, i) => (
          <button key={m.src} onClick={() => setIndex(i)} className={`group text-left ${i % 4 === 1 ? 'md:translate-y-10' : ''}`} aria-label={`Open memory: ${m.caption}`}>
            <ImageReveal from={i % 2 ? 'right' : 'left'} delay={(i % 3) * 0.1} className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_20px_40px_-25px_rgba(77,58,82,.6)]">
              <Img src={m.src} alt={m.caption} sizes="(min-width: 768px) 33vw, 50vw" widths={[400, 640, 960]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </ImageReveal>
            <p className="mt-3 flex items-center gap-2 font-serif text-lg italic">
              <Heart size={13} className="fill-rose text-rose" /> {m.caption}
            </p>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-plum/[.96] text-cream', caption: 'font-script text-4xl text-blush', meta: 'text-lilac' }} />
    </section>
  );
}

/** Handwritten-style letter; each line reveals as it scrolls into view. */
export function Letter() {
  return (
    <section id="letter" className="dreamy px-5 py-24 sm:py-32">
      <Heading eyebrow="A special message" title="Read this slowly" />
      <div className="relative mx-auto mt-14 max-w-2xl rounded-[2rem] bg-white/80 px-7 py-12 shadow-[0_30px_70px_-40px_rgba(77,58,82,.6)] backdrop-blur sm:px-14">
        <div className="absolute inset-x-10 top-0 h-1 rounded-b-full bg-gradient-to-r from-blush via-champagne to-lilac" />
        {birthday.letter.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
            className={`font-serif text-2xl leading-relaxed sm:text-[1.7rem] ${i === 0 ? 'mb-4 font-script text-4xl text-rose' : 'italic'}`}
          >
            {line}
          </motion.p>
        ))}
        <p className="mt-8 text-right font-script text-3xl text-lavender">{birthday.from}</p>
      </div>
    </section>
  );
}

export function CakeWish() {
  const [lit, setLit] = useState(true);
  const wish = () => {
    setLit(false);
    setTimeout(() => burst(PARTY), 500);
  };
  return (
    <section id="wish" className="px-5 py-24 text-center sm:py-32">
      <Heading eyebrow="The birthday cake" title="Close your eyes…" />
      <Reveal className="mx-auto mt-10 w-full max-w-md">
        <Cake lit={lit} candles={7} theme={CAKE} className="w-full" />
      </Reveal>
      <AnimatePresence mode="wait">
        {lit ? (
          <motion.button
            key="btn"
            onClick={wish}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mx-auto mt-8 flex items-center gap-2 rounded-full bg-gradient-to-r from-rose to-lavender px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg"
          >
            <Wand2 size={16} /> Make a Wish
          </motion.button>
        ) : (
          <motion.div key="msg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <p className="shimmer-text mt-8 font-script text-5xl sm:text-6xl">{birthday.wish}</p>
            <button onClick={() => setLit(true)} className="mt-4 text-sm text-lavender underline underline-offset-4">
              Light the candles again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Surprise() {
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);
  const show = () => {
    setOpen(true);
    setTimeout(() => heartsBurst(['#e59ab2', '#f9d3df', '#c9a45c']), 300);
  };
  return (
    <section id="surprise" className="dreamy px-5 py-24 text-center sm:py-32">
      <Heading eyebrow="Wait, there’s more" title="One last thing" />
      <motion.button
        onClick={show}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: ['0 0 0 0 rgba(229,154,178,.6)', '0 0 0 18px rgba(229,154,178,0)'] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="mx-auto mt-10 rounded-full bg-plum px-8 py-5 font-serif text-2xl italic text-cream"
      >
        Click Here for One Last Surprise ❤️
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-plum/95 px-6 text-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Floaters kind="hearts" count={22} colors={['#e59ab2', '#f9d3df', '#d9c8f0', '#c9a45c']} size={[14, 34]} />
            <button onClick={() => setOpen(false)} aria-label="Close surprise" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-cream/40">
              <X size={18} />
            </button>
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }} className="relative max-w-xl">
              <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.2, repeat: Infinity }} className="mx-auto mb-6 w-fit">
                <Heart size={64} className="fill-rose text-rose drop-shadow-[0_0_30px_rgba(229,154,178,.9)]" />
              </motion.div>
              <h3 className="font-script text-6xl text-blush sm:text-7xl">{birthday.surprise.title}</h3>
              <p className="mt-6 font-serif text-2xl italic leading-relaxed">{birthday.surprise.message}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Finale() {
  return (
    <>
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <Img src={birthday.finale.photo} alt="Balloons floating up" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/40 to-lilac/20" />
        <Floaters kind="balloons" count={10} colors={['#f9d3df', '#d9c8f0', '#f2dca6']} size={[26, 44]} />
        <motion.div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-cream" onViewportEnter={() => burst(PARTY)} viewport={{ once: true, amount: 0.6 }}>
          <Reveal>
            <p className="eyebrow text-lilac">Once again</p>
            <h2 className="mt-4 font-serif text-6xl italic sm:text-8xl">Happy Birthday!</h2>
            <p className="mt-2 font-script text-7xl text-blush sm:text-8xl">{birthday.name}</p>
            <p className="mx-auto mt-6 max-w-md text-lg text-cream/90">{birthday.finale.message}</p>
            <p className="mt-6 font-script text-3xl text-champagne">{birthday.from}</p>
          </Reveal>
        </motion.div>
      </section>
      <footer className="bg-cream px-6 py-8 text-center text-xs uppercase tracking-[0.2em] text-plum/60">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-rose">
          <ArrowLeft size={13} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}
