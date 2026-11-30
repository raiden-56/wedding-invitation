import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Gift, Heart, RotateCw, Sparkles, X } from 'lucide-react';
import {
  Cake,
  EASE,
  Floaters,
  GiftBox,
  ImageReveal,
  Img,
  Lightbox,
  Reveal,
  burst,
  dashboardUrl,
  heartsBurst,
  useLockBodyScroll,
  useTypewriter,
} from '@wedding/shared';
import { birthday } from '../data/birthday.js';

const LOVE = ['#e79aa8', '#f7c6cf', '#d8b26e', '#ffffff', '#f7d2bd'];

export function Heading({ eyebrow, title }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className="eyebrow text-rose">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-3 font-script text-6xl text-rosewood sm:text-7xl">{title}</h2>
      </Reveal>
    </div>
  );
}

export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <div className="grid min-h-[100svh] md:grid-cols-2">
        <div className="relative h-[60svh] overflow-hidden md:h-auto">
          <motion.div style={{ y }} className="absolute inset-[-8%_0]">
            <motion.div className="h-full w-full" initial={{ scale: 1.15 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.4, ease: EASE }}>
              <Img src={birthday.hero.photo} alt={birthday.hero.alt} priority sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover" />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent md:bg-gradient-to-l" />
        </div>
        <div className="blush-wash relative flex flex-col justify-center px-6 py-14 text-center md:px-14 md:text-left">
          <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.4 }} className="eyebrow text-rose">
            For {birthday.name}, on your day
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.3, ease: EASE, delay: 0.5 }}
            className="mt-4 font-serif text-5xl leading-[1.08] sm:text-6xl lg:text-7xl"
          >
            Happy Birthday,
            <span className="mt-2 block font-script text-6xl text-rosewood sm:text-7xl lg:text-8xl">{birthday.nickname} ❤️</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.2, duration: 1 }} className="mt-6 max-w-md text-lg italic leading-relaxed text-wine/80 md:mx-0">
            {birthday.subtitle}
          </motion.p>
        </div>
      </div>
      <Floaters kind="petals" count={16} colors={['#f7c6cf', '#e79aa8', '#f7d2bd']} size={[10, 18]} />
    </section>
  );
}

export function Memories() {
  const [index, setIndex] = useState(null);
  const images = birthday.memories;
  const spans = ['md:col-span-7 aspect-[4/3]', 'md:col-span-5 aspect-[4/5]', 'md:col-span-4 aspect-[3/4]', 'md:col-span-4 aspect-[3/4]', 'md:col-span-4 aspect-[3/4]'];
  return (
    <section id="memories" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="Our memories" title="Little moments, big love" />
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
        {images.map((m, i) => {
          const span = spans[i % spans.length];
          return (
            <button key={m.src} onClick={() => setIndex(i)} className={`group col-span-1 text-left ${span.split(' ')[0]} ${i % 5 === 0 ? 'col-span-2' : ''}`} aria-label={`Open memory: ${m.caption}`}>
              <ImageReveal from="bottom" delay={(i % 3) * 0.08} className={`${span.split(' ')[1]} overflow-hidden rounded-xl`}>
                <Img src={m.src} alt={m.caption} sizes="(min-width: 768px) 40vw, 50vw" widths={[400, 640, 960, 1280]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </ImageReveal>
              <p className="mt-2 font-hand text-2xl text-rosewood">{m.caption}</p>
              <p className="eyebrow text-[10px] text-wine/50">{m.note}</p>
            </button>
          );
        })}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-wine/[.96] text-ivory', caption: 'font-hand text-4xl text-blush', meta: 'text-peach' }} />
    </section>
  );
}

/** Letter typed out once it scrolls into view. */
export function Letter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { shown, done } = useTypewriter(birthday.letter, { start: inView, speed: 28 });
  return (
    <section id="letter" className="blush-wash px-5 py-24 sm:py-32">
      <Heading eyebrow="A letter from the heart" title="Dear you," />
      <div ref={ref} className="lined relative mx-auto mt-12 max-w-2xl rounded-sm bg-white px-8 py-10 shadow-[0_30px_70px_-40px_rgba(90,42,54,.6)] sm:px-14">
        <div className="absolute bottom-0 left-12 top-0 w-px bg-rose/40" />
        <p className="min-h-[18rem] whitespace-pre-line font-hand text-[1.7rem] leading-[39px] text-wine">
          {shown}
          {!done && <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-rosewood align-middle" />}
        </p>
        {done && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-right font-script text-4xl text-rosewood">
            {birthday.from}
          </motion.p>
        )}
      </div>
    </section>
  );
}

function ReasonCard({ r, i }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.button
      onClick={() => setFlipped((f) => !f)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay: (i % 3) * 0.1 }}
      className="flip h-56 w-full text-left"
      aria-label={`${r.title}: ${flipped ? r.text : 'tap to reveal'}`}
    >
      <motion.div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }} animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.8, ease: EASE }}>
        <div className="face absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-blush to-peach p-6 text-center shadow-md">
          <span className="font-script text-6xl text-rosewood">{i + 1}</span>
          <p className="mt-2 font-serif text-xl">{r.title}</p>
          <p className="eyebrow mt-4 flex items-center gap-1 text-[10px] text-wine/60">
            <RotateCw size={11} /> Tap to reveal
          </p>
        </div>
        <div className="face absolute inset-0 flex items-center justify-center rounded-2xl bg-rosewood p-6 text-center text-ivory shadow-md [transform:rotateY(180deg)]">
          <p className="font-hand text-2xl leading-snug">{r.text}</p>
        </div>
      </motion.div>
    </motion.button>
  );
}

export function Reasons() {
  return (
    <section id="reasons" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="Why you are special" title="Reasons I adore you" />
      <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {birthday.reasons.map((r, i) => (
          <ReasonCard key={r.title} r={r} i={i} />
        ))}
      </div>
    </section>
  );
}

export function Wish() {
  const [lit, setLit] = useState(true);
  return (
    <section id="wish" className="blush-wash px-5 py-24 text-center sm:py-32">
      <Heading eyebrow="A birthday wish" title="Close your eyes" />
      <Reveal className="mx-auto mt-10 w-full max-w-md">
        <Cake lit={lit} candles={6} theme={{ tiers: ['#f2b6c1', '#f7d2bd', '#fff1ee'], drip: '#e79aa8', accent: '#d8b26e', candle: ['#ffffff', '#f7c6cf', '#f6dfa8'] }} className="w-full" />
      </Reveal>
      {lit ? (
        <motion.button
          onClick={() => {
            setLit(false);
            setTimeout(() => burst(LOVE), 500);
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mx-auto mt-8 flex items-center gap-2 rounded-full bg-rosewood px-8 py-4 font-sans text-xs uppercase tracking-[0.25em] text-ivory shadow-lg"
        >
          <Sparkles size={15} /> Make Your Birthday Wish
        </motion.button>
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <p className="mt-8 font-script text-5xl text-rosewood">{birthday.wishLine}</p>
          <button onClick={() => setLit(true)} className="mt-3 text-sm italic text-wine/60 underline underline-offset-4">
            Light them again
          </button>
        </motion.div>
      )}
    </section>
  );
}

export function Surprise() {
  const [stage, setStage] = useState('closed');
  useLockBodyScroll(stage === 'shown');
  const open = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('shown');
      heartsBurst(['#e79aa8', '#f7c6cf', '#d8b26e']);
    }, 1100);
  };
  const s = birthday.surprise;
  return (
    <section id="surprise" className="px-5 py-24 text-center sm:py-32">
      <Heading eyebrow="The big surprise" title="Open me" />
      <motion.button onClick={open} aria-label="Open the mystery gift" whileHover={{ scale: 1.04, rotate: 2 }} className="mx-auto mt-10 block h-56 w-56">
        <GiftBox open={stage !== 'closed'} theme={{ box: '#e79aa8', boxShade: '#b8586b', lid: '#f2b6c1', ribbon: '#d8b26e', glow: '#ffe6ec' }} className="h-full w-full" />
      </motion.button>
      <p className="mt-6 flex items-center justify-center gap-2 italic text-wine/70">
        <Gift size={16} /> Tap the gift
      </p>
      <AnimatePresence>
        {stage === 'shown' && (
          <motion.div className="fixed inset-0 z-[90] overflow-y-auto bg-wine/95 px-6 py-16 text-ivory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Floaters kind="hearts" count={18} colors={['#e79aa8', '#f7c6cf', '#d8b26e']} />
            <button onClick={() => setStage('closed')} aria-label="Close surprise" className="fixed right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-ivory/40">
              <X size={18} />
            </button>
            <div className="relative mx-auto flex min-h-full max-w-4xl flex-col items-center justify-center">
              <motion.h3 initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="font-script text-7xl text-blush">
                {s.title}
              </motion.h3>
              <p className="mt-4 max-w-xl text-xl italic leading-relaxed">{s.message}</p>
              <div className="mt-10 grid w-full grid-cols-3 gap-3">
                {s.photos.map((p, i) => (
                  <motion.div key={p} initial={{ opacity: 0, y: 40, rotate: (i - 1) * 6 }} animate={{ opacity: 1, y: 0, rotate: (i - 1) * 4 }} transition={{ delay: 0.5 + i * 0.15 }} className="aspect-[3/4] overflow-hidden rounded-lg border-4 border-white shadow-xl">
                    <Img src={p} alt="" sizes="30vw" widths={[400, 640]} className="h-full w-full object-cover" />
                  </motion.div>
                ))}
              </div>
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
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <Img src={birthday.finale.photo} alt={birthday.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine/90 via-wine/40 to-transparent" />
        <Floaters kind="petals" count={14} colors={['#f7c6cf', '#e79aa8']} size={[10, 16]} />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-24 text-center text-ivory">
          <Reveal>
            <Heart size={34} className="mx-auto fill-blush text-blush" />
            <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl italic leading-tight sm:text-6xl">{birthday.finale.line}</h2>
            <p className="mt-6 font-script text-7xl text-blush">{birthday.name}</p>
            <p className="mt-2 font-hand text-3xl text-peach">{birthday.from}</p>
          </Reveal>
        </div>
      </section>
      <footer className="bg-ivory px-6 py-8 text-center font-sans text-xs uppercase tracking-[0.2em] text-wine/60">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-rosewood">
          <ArrowLeft size={13} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}
