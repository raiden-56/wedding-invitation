import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Sparkles, X } from 'lucide-react';
import { Cake, EASE, Floaters, GiftBox, ImageReveal, Img, Lightbox, Reveal, burst, dashboardUrl, fireworks, useLockBodyScroll } from '@wedding/shared';
import { birthday } from '../data/birthday.js';
import { GOLD, GOLD_GIFT } from './Intro.jsx';

export function Heading({ eyebrow, title }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className="eyebrow text-gold">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-display text-4xl tracking-[0.08em] sm:text-6xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="gold-line mx-auto mt-6 h-px w-40" />
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const letters = birthday.name.toUpperCase().split('');
  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div className="h-full w-full" initial={{ scale: 1.25, opacity: 0 }} animate={ready ? { scale: 1, opacity: 1 } : {}} transition={{ duration: 3, ease: EASE }}>
          <Img src={birthday.hero.photo} alt={birthday.hero.alt} priority className="h-full w-full object-cover object-[50%_25%] [filter:grayscale(.35)_contrast(1.1)]" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/40 to-onyx/60" />
      <Floaters kind="sparkles" count={34} colors={GOLD} size={[2, 5]} />
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center">
        <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} className="eyebrow text-gold">
          {birthday.dateLabel}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={ready ? { opacity: 1, letterSpacing: '0.12em' } : {}}
          transition={{ duration: 2, ease: EASE, delay: 0.6 }}
          className="mt-5 font-display text-2xl text-pearl sm:text-4xl"
        >
          HAPPY BIRTHDAY
        </motion.h1>
        <h2 className="mt-2 flex font-display text-[22vw] leading-none sm:text-[11rem]">
          {letters.map((l, i) => (
            <motion.span
              key={i}
              className="gold-foil"
              initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
              animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.2, ease: EASE, delay: 1 + i * 0.12 }}
              onAnimationComplete={i === letters.length - 1 ? () => burst(GOLD, { spread: 100 }) : undefined}
            >
              {l}
            </motion.span>
          ))}
        </h2>
      </div>
    </section>
  );
}

export function Moments() {
  const [index, setIndex] = useState(null);
  const images = birthday.moments;
  return (
    <section id="moments" className="px-5 py-28 sm:py-36">
      <Heading eyebrow="Celebration moments" title="The Gallery" />
      <div className="mx-auto mt-16 grid max-w-6xl auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
        {images.map((m, i) => (
          <button
            key={m.src}
            onClick={() => setIndex(i)}
            className={`group relative overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''} ${i === 3 ? 'md:col-span-2' : ''} ${i === 6 ? 'col-span-2' : ''}`}
            aria-label={`Open moment: ${m.caption}`}
          >
            <ImageReveal from={i % 2 ? 'top' : 'bottom'} delay={(i % 4) * 0.08} className="absolute inset-0">
              <Img src={m.src} alt={m.caption} sizes="(min-width: 768px) 50vw, 100vw" widths={[480, 768, 1080, 1440]} className="h-full w-full object-cover grayscale-[40%] transition duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
            </ImageReveal>
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-left">
              <p className="eyebrow text-[9px] text-gold">{m.note}</p>
              <p className="font-serif text-xl italic text-pearl sm:text-2xl">{m.caption}</p>
            </div>
            <span className="pointer-events-none absolute inset-2 border border-gold/0 transition duration-700 group-hover:border-gold/60" />
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-onyx/[.97] text-pearl', caption: 'font-serif text-3xl italic text-gold-light', meta: 'text-gold' }} />
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="bg-charcoal px-5 py-28 sm:py-36">
      <Heading eyebrow="The story" title="Her Remarkable Journey" />
      <div className="relative mx-auto mt-20 max-w-6xl space-y-24">
        <div className="gold-line absolute bottom-0 left-1/2 top-0 hidden w-px md:block" />
        {birthday.story.map((s, i) => (
          <div key={s.title} className="relative grid items-center gap-8 md:grid-cols-2 md:gap-20">
            <ImageReveal from={i % 2 ? 'right' : 'left'} className={`aspect-[4/3] overflow-hidden ${i % 2 ? 'md:order-2' : ''}`}>
              <Img src={s.photo} alt={s.title} sizes="(min-width: 768px) 45vw, 100vw" className="h-full w-full object-cover grayscale-[30%]" />
            </ImageReveal>
            <Reveal className={i % 2 ? 'md:order-1 md:text-right' : ''}>
              <p className="gold-foil font-display text-6xl sm:text-7xl">{s.year}</p>
              <h3 className="mt-3 font-serif text-4xl italic">{s.title}</h3>
              <p className={`mt-4 max-w-md leading-relaxed text-pearl/75 ${i % 2 ? 'md:ml-auto' : ''}`}>{s.text}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Letter in a black & gold card; words brighten one by one as you scroll through it. */
export function Message() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const words = birthday.message.split(' ');
  return (
    <section id="message" className="px-5 py-28 sm:py-36">
      <Heading eyebrow="A message for you" title={`Dear ${birthday.name}`} />
      <div ref={ref} className="relative mx-auto mt-14 max-w-3xl border border-gold/40 bg-gradient-to-b from-charcoal to-onyx p-8 sm:p-14">
        <span className="absolute inset-2 border border-gold/15" />
        <p className="relative font-serif text-2xl leading-relaxed sm:text-3xl">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
        <p className="relative mt-8 text-right font-display text-sm tracking-[0.3em] text-gold">{birthday.from}</p>
      </div>
    </section>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export function CakeSection() {
  const [lit, setLit] = useState(true);
  return (
    <section id="cake" className="bg-charcoal px-5 py-28 text-center sm:py-36">
      <Heading eyebrow="Cake & candles" title="Make a Wish" />
      <Reveal className="mx-auto mt-12 w-full max-w-md">
        <Cake lit={lit} candles={5} theme={{ plate: '#2b2b30', tiers: ['#141416', '#1e1e21', '#2b2b30'], frosting: '#d4af6a', drip: '#d4af6a', accent: '#f3e6c5', candle: ['#d4af6a', '#f3e6c5'] }} className="w-full drop-shadow-[0_0_50px_rgba(212,175,106,.25)]" />
      </Reveal>
      {lit ? (
        <button
          onClick={() => {
            setLit(false);
            setTimeout(() => {
              burst(GOLD, { spread: 120 });
              fireworks(GOLD, 2000);
            }, 500);
          }}
          className="mx-auto mt-10 flex items-center gap-2 border border-gold px-8 py-4 font-display text-xs tracking-[0.35em] text-gold transition hover:bg-gold hover:text-onyx"
        >
          <Sparkles size={14} /> Make a Wish
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <p className="gold-foil mt-10 font-serif text-4xl italic sm:text-5xl">May every wish come true.</p>
          <button onClick={() => setLit(true)} className="mt-4 text-xs uppercase tracking-[0.3em] text-pearl/50 hover:text-gold">
            Relight
          </button>
        </motion.div>
      )}
    </section>
  );
}

export function Surprise() {
  const [stage, setStage] = useState('closed');
  useLockBodyScroll(stage === 'shown');
  const s = birthday.surprise;
  const open = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('shown');
      burst(GOLD);
    }, 1100);
  };
  return (
    <section id="surprise" className="px-5 py-28 text-center sm:py-36">
      <Heading eyebrow="The ultimate surprise" title="Open Your Gift" />
      <motion.button onClick={open} aria-label="Open the golden gift" whileHover={{ scale: 1.05 }} className="mx-auto mt-12 block h-56 w-56">
        <GiftBox open={stage !== 'closed'} theme={{ ...GOLD_GIFT, box: '#d4af6a', boxShade: '#9c7a3c', lid: '#e6c98a', ribbon: '#0b0b0c' }} className="h-full w-full drop-shadow-[0_0_40px_rgba(212,175,106,.4)]" />
      </motion.button>
      <AnimatePresence>
        {stage === 'shown' && (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-onyx/97 px-6 py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Floaters kind="sparkles" count={30} colors={GOLD} size={[2, 5]} />
            <button onClick={() => setStage('closed')} aria-label="Close" className="fixed right-5 top-5 z-10 grid h-11 w-11 place-items-center border border-gold/50 text-gold">
              <X size={18} />
            </button>
            <div className="relative grid max-w-5xl items-center gap-10 md:grid-cols-2">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE }} className="aspect-[4/5] overflow-hidden border border-gold/40 p-2">
                <Img src={s.photo} alt="" sizes="50vw" className="h-full w-full object-cover" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }} className="text-center md:text-left">
                <p className="eyebrow text-gold">Shh… it’s a secret</p>
                <h3 className="gold-foil mt-4 font-display text-4xl sm:text-5xl">{s.title}</h3>
                <p className="mt-6 font-serif text-2xl italic leading-relaxed">{s.message}</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Finale() {
  return (
    <>
      <motion.section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center" onViewportEnter={() => fireworks(GOLD, 3500)} viewport={{ once: true, amount: 0.6 }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,106,.15),transparent_65%)]" />
        <Floaters kind="sparkles" count={40} colors={GOLD} size={[2, 5]} />
        <Reveal className="relative">
          <p className="font-display text-xl tracking-[0.2em] text-pearl sm:text-3xl">{birthday.finale.line}</p>
          <div className="gold-line mx-auto my-10 h-px w-56" />
          <h2 className="font-serif text-5xl italic sm:text-7xl">Happy Birthday,</h2>
          <p className="gold-foil mt-2 font-display text-7xl sm:text-9xl">{birthday.name}!</p>
          <p className="eyebrow mt-8 text-gold">{birthday.from}</p>
        </Reveal>
      </motion.section>
      <footer className="border-t border-gold/15 px-6 py-8 text-center text-[10px] uppercase tracking-[0.3em] text-pearl/50">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-gold">
          <ArrowLeft size={12} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}
